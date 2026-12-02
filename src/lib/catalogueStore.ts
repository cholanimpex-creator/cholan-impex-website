import { useEffect, useState } from 'react';
import { companyInfo } from '@/data/site';
import { isSafeAssetUrl } from '@/lib/productsStore';
import { supabase } from '@/lib/supabase';

const MAX_PDF_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

export const DEFAULT_CATALOGUE_URL = companyInfo.catalogueUrl;
export const CATALOGUE_DOWNLOAD_FILENAME = 'Cholan-Impex-Product-Catalogue.pdf';

export type CatalogueSource = 'default' | 'custom';

export type CatalogueSettings = {
  activeSource: CatalogueSource;
  customPdfUrl: string | null;
  customPdfPath: string | null;
  customPdfName: string | null;
  updatedAt?: string;
};

type DbCatalogueRow = {
  id: string;
  active_source: CatalogueSource;
  custom_pdf_url: string | null;
  custom_pdf_path: string | null;
  custom_pdf_name: string | null;
  updated_at?: string;
};

const defaultSettings: CatalogueSettings = {
  activeSource: 'default',
  customPdfUrl: null,
  customPdfPath: null,
  customPdfName: null,
};

let cachedSettings: CatalogueSettings = defaultSettings;
let hasFetchedCatalogueOnce = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function mapRow(row: DbCatalogueRow): CatalogueSettings {
  return {
    activeSource: row.active_source === 'custom' && row.custom_pdf_url ? 'custom' : 'default',
    customPdfUrl: row.custom_pdf_url,
    customPdfPath: row.custom_pdf_path,
    customPdfName: row.custom_pdf_name,
    updatedAt: row.updated_at,
  };
}

export function getEffectiveCatalogueUrl(settings: CatalogueSettings): string {
  if (settings.activeSource === 'custom' && settings.customPdfUrl && isSafeAssetUrl(settings.customPdfUrl)) {
    const sep = settings.customPdfUrl.includes('?') ? '&' : '?';
    return `${settings.customPdfUrl}${sep}download=${encodeURIComponent(CATALOGUE_DOWNLOAD_FILENAME)}`;
  }
  return DEFAULT_CATALOGUE_URL;
}

export async function refreshCatalogueSettings(): Promise<CatalogueSettings> {
  const { data, error } = await supabase
    .from('catalogue_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();

  if (!error && data) {
    cachedSettings = mapRow(data as DbCatalogueRow);
    notifyListeners();
  }
  hasFetchedCatalogueOnce = true;
  return cachedSettings;
}

export function useCatalogue() {
  const [settings, setSettings] = useState<CatalogueSettings>(cachedSettings);
  const [loading, setLoading] = useState(!hasFetchedCatalogueOnce);

  useEffect(() => {
    const sync = () => setSettings(cachedSettings);
    listeners.add(sync);

    if (!hasFetchedCatalogueOnce) {
      refreshCatalogueSettings().finally(() => setLoading(false));
    }

    return () => {
      listeners.delete(sync);
    };
  }, []);

  return {
    settings,
    catalogueUrl: getEffectiveCatalogueUrl(settings),
    loading,
    refresh: refreshCatalogueSettings,
  };
}

export async function uploadCustomCatalogueAdmin(file: File): Promise<CatalogueSettings> {
  const isPdf =
    file.type === 'application/pdf' && file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) {
    throw new Error('Please upload a valid PDF file (.pdf).');
  }
  if (file.size > MAX_PDF_SIZE_BYTES) {
    throw new Error('Catalogue PDF must be 20 MB or smaller.');
  }

  // Remove previous custom PDF from storage if one exists
  if (cachedSettings.customPdfPath) {
    await supabase.storage
      .from('catalogues')
      .remove([cachedSettings.customPdfPath])
      .catch(() => undefined);
  }

  const filePath = `cholan-catalogue-${Date.now()}.pdf`;
  const { error: uploadError } = await supabase.storage
    .from('catalogues')
    .upload(filePath, file, { upsert: true, contentType: 'application/pdf' });

  if (uploadError) {
    throw uploadError;
  }

  const { data: urlData } = supabase.storage.from('catalogues').getPublicUrl(filePath);

  const { data, error: dbError } = await supabase
    .from('catalogue_settings')
    .upsert(
      {
        id: 'default',
        active_source: 'custom',
        custom_pdf_url: urlData.publicUrl,
        custom_pdf_path: filePath,
        custom_pdf_name: file.name,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    )
    .select('*')
    .single();

  if (dbError) {
    throw dbError;
  }

  cachedSettings = mapRow(data as DbCatalogueRow);
  notifyListeners();
  return cachedSettings;
}

export async function setCatalogueSourceAdmin(source: CatalogueSource): Promise<CatalogueSettings> {
  if (source === 'custom' && !cachedSettings.customPdfUrl) {
    throw new Error('Please upload a custom PDF before selecting it.');
  }

  const { data, error } = await supabase
    .from('catalogue_settings')
    .upsert(
      {
        id: 'default',
        active_source: source,
        custom_pdf_url: cachedSettings.customPdfUrl,
        custom_pdf_path: cachedSettings.customPdfPath,
        custom_pdf_name: cachedSettings.customPdfName,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    )
    .select('*')
    .single();

  if (error) {
    throw error;
  }

  cachedSettings = mapRow(data as DbCatalogueRow);
  notifyListeners();
  return cachedSettings;
}

export async function deleteCustomCatalogueAdmin(): Promise<CatalogueSettings> {
  if (cachedSettings.customPdfPath) {
    const { error: removeError } = await supabase.storage
      .from('catalogues')
      .remove([cachedSettings.customPdfPath]);

    if (removeError) {
      throw removeError;
    }
  }

  const { data, error: dbError } = await supabase
    .from('catalogue_settings')
    .upsert(
      {
        id: 'default',
        active_source: 'default',
        custom_pdf_url: null,
        custom_pdf_path: null,
        custom_pdf_name: null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    )
    .select('*')
    .single();

  if (dbError) {
    throw dbError;
  }

  cachedSettings = mapRow(data as DbCatalogueRow);
  notifyListeners();
  return cachedSettings;
}

import { useEffect, useState } from 'react';
import { products as staticProducts, type Product } from '@/data/products';
import { supabase } from '@/lib/supabase';

export const DEFAULT_CATEGORIES = [
  'Indian Coffee',
  'Cardamom',
  'Custom Spices',
] as const;

export const PROTECTED_PRODUCT_IDS = new Set(['arabica', 'robusta', 'cardamom']);
export const MAX_DISPLAY_PRODUCTS = 6;

export type ProductRecord = Product & {
  isActive: boolean;
  isProtected: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
};

export type CategoryRecord = {
  id: string;
  name: string;
  sortOrder: number;
};

export type DisplaySelectionMap = Record<string, string[]>;

type DbProductRow = {
  id: string;
  name: string;
  category: string;
  origin: string;
  region: string;
  description: string;
  grades: string;
  processing_methods: string;
  moisture_content: string;
  available_sizes: string | null;
  specifications: string;
  packaging: string;
  moq: string;
  image: string;
  alt: string;
  is_active: boolean;
  is_protected?: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

type DbCategoryRow = {
  id: string;
  name: string;
  sort_order: number;
};

type DbDisplayRow = {
  category_key: string;
  product_id: string;
  display_order: number;
};

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);
const ALLOWED_IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif']);
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function isSafeAssetUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function slugifyCategory(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapRowToProduct(row: DbProductRow): ProductRecord {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    origin: row.origin,
    region: row.region,
    description: row.description,
    grades: row.grades,
    processingMethods: row.processing_methods,
    moistureContent: row.moisture_content,
    availableSizes: row.available_sizes || undefined,
    specifications: row.specifications,
    packaging: row.packaging,
    moq: row.moq,
    image: isSafeAssetUrl(row.image) ? row.image : '',
    alt: row.alt,
    isActive: row.is_active,
    isProtected: Boolean(row.is_protected) || PROTECTED_PRODUCT_IDS.has(row.id),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapProductToRow(product: ProductRecord): Omit<DbProductRow, 'created_at' | 'updated_at'> {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    origin: product.origin,
    region: product.region,
    description: product.description,
    grades: product.grades,
    processing_methods: product.processingMethods,
    moisture_content: product.moistureContent,
    available_sizes: product.availableSizes?.trim() || null,
    specifications: product.specifications,
    packaging: product.packaging,
    moq: product.moq,
    image: product.image,
    alt: product.alt,
    is_active: product.isActive,
    is_protected: product.isProtected || PROTECTED_PRODUCT_IDS.has(product.id),
    sort_order: product.sortOrder,
  };
}

const initialStatic: ProductRecord[] = staticProducts.map((p, index) => ({
  ...p,
  isActive: true,
  isProtected: PROTECTED_PRODUCT_IDS.has(p.id),
  sortOrder: index + 1,
}));

const initialCategories: CategoryRecord[] = DEFAULT_CATEGORIES.map((name, index) => ({
  id: slugifyCategory(name),
  name,
  sortOrder: index + 1,
}));

let cachedProducts: ProductRecord[] = initialStatic;
let hasFetchedOnce = false;
const productListeners = new Set<() => void>();

let cachedCategories: CategoryRecord[] = initialCategories;
let hasFetchedCategoriesOnce = false;
const categoryListeners = new Set<() => void>();

let cachedDisplayMap: DisplaySelectionMap = {};
let hasFetchedDisplayOnce = false;
const displayListeners = new Set<() => void>();

function notifyProductListeners() {
  for (const listener of productListeners) {
    listener();
  }
}

function notifyCategoryListeners() {
  for (const listener of categoryListeners) {
    listener();
  }
}

function notifyDisplayListeners() {
  for (const listener of displayListeners) {
    listener();
  }
}

function mergeCategoryNames(
  dbCategories: CategoryRecord[],
  productsList: ProductRecord[],
): CategoryRecord[] {
  const byName = new Map<string, CategoryRecord>();
  for (const def of initialCategories) {
    byName.set(def.name.toLowerCase(), def);
  }
  for (const cat of dbCategories) {
    if (cat.name.trim()) {
      byName.set(cat.name.trim().toLowerCase(), cat);
    }
  }
  for (const prod of productsList) {
    const clean = prod.category?.trim();
    if (clean && !byName.has(clean.toLowerCase())) {
      byName.set(clean.toLowerCase(), {
        id: slugifyCategory(clean) || clean.toLowerCase(),
        name: clean,
        sortOrder: 100,
      });
    }
  }
  return Array.from(byName.values()).sort(
    (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name),
  );
}

export async function refreshPublicProducts(): Promise<ProductRecord[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (!error && data) {
    cachedProducts = (data as DbProductRow[]).map(mapRowToProduct);
    cachedCategories = mergeCategoryNames(cachedCategories, cachedProducts);
    notifyProductListeners();
    notifyCategoryListeners();
  }
  hasFetchedOnce = true;
  return cachedProducts;
}

export async function refreshCategories(): Promise<CategoryRecord[]> {
  const { data, error } = await supabase
    .from('product_categories')
    .select('id, name, sort_order')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });

  if (!error && data) {
    const activeCategorySet = new Set(
      cachedProducts.map(p => p.category?.trim().toLowerCase()).filter(Boolean),
    );
    const coreSet = new Set(DEFAULT_CATEGORIES.map(c => c.toLowerCase()));

    const mapped = (data as DbCategoryRow[])
      .filter(row => {
        const key = row.name.trim().toLowerCase();
        // Keep core categories or categories that currently have at least one product
        return coreSet.has(key) || !hasFetchedOnce || activeCategorySet.has(key);
      })
      .map(row => ({
        id: row.id,
        name: row.name,
        sortOrder: row.sort_order,
      }));
    cachedCategories = mergeCategoryNames(mapped, cachedProducts);
  } else {
    cachedCategories = mergeCategoryNames(cachedCategories, cachedProducts);
  }
  hasFetchedCategoriesOnce = true;
  notifyCategoryListeners();
  return cachedCategories;
}

export async function refreshCategoryDisplay(): Promise<DisplaySelectionMap> {
  const { data, error } = await supabase
    .from('category_display_products')
    .select('category_key, product_id, display_order')
    .order('display_order', { ascending: true });

  if (!error && data) {
    const nextMap: DisplaySelectionMap = {};
    for (const row of data as DbDisplayRow[]) {
      if (!nextMap[row.category_key]) {
        nextMap[row.category_key] = [];
      }
      if (nextMap[row.category_key].length < MAX_DISPLAY_PRODUCTS) {
        nextMap[row.category_key].push(row.product_id);
      }
    }
    cachedDisplayMap = nextMap;
    notifyDisplayListeners();
  }
  hasFetchedDisplayOnce = true;
  return cachedDisplayMap;
}

export function useProducts() {
  const [items, setItems] = useState<ProductRecord[]>(cachedProducts);
  const [loading, setLoading] = useState(!hasFetchedOnce);

  useEffect(() => {
    const sync = () => setItems(cachedProducts);
    productListeners.add(sync);

    if (!hasFetchedOnce) {
      refreshPublicProducts().finally(() => setLoading(false));
    }

    return () => {
      productListeners.delete(sync);
    };
  }, []);

  return {
    products: items,
    loading,
    refresh: refreshPublicProducts,
  };
}

export function useCategories() {
  const [categories, setCategories] = useState<CategoryRecord[]>(cachedCategories);
  const [loading, setLoading] = useState(!hasFetchedCategoriesOnce);

  useEffect(() => {
    const sync = () => setCategories(cachedCategories);
    categoryListeners.add(sync);

    if (!hasFetchedCategoriesOnce) {
      refreshCategories().finally(() => setLoading(false));
    }

    return () => {
      categoryListeners.delete(sync);
    };
  }, []);

  return {
    categories,
    categoryNames: categories.map(c => c.name),
    loading,
    refresh: refreshCategories,
  };
}

export function useCategoryDisplay() {
  const [displayMap, setDisplayMap] = useState<DisplaySelectionMap>(cachedDisplayMap);
  const [loading, setLoading] = useState(!hasFetchedDisplayOnce);

  useEffect(() => {
    const sync = () => setDisplayMap(cachedDisplayMap);
    displayListeners.add(sync);

    if (!hasFetchedDisplayOnce) {
      refreshCategoryDisplay().finally(() => setLoading(false));
    }

    return () => {
      displayListeners.delete(sync);
    };
  }, []);

  return {
    displayMap,
    hasConfiguredDisplay: Object.keys(displayMap).length > 0,
    loading,
    refresh: refreshCategoryDisplay,
  };
}

export async function createCategoryAdmin(rawName: string): Promise<CategoryRecord> {
  const name = rawName.trim();
  const id = slugifyCategory(name);
  if (!name || !id) {
    throw new Error('Please enter a valid category name.');
  }

  const existing = cachedCategories.find(c => c.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    return existing;
  }

  const nextSort =
    cachedCategories.length > 0
      ? Math.max(...cachedCategories.map(c => c.sortOrder)) + 1
      : 10;

  const { data, error } = await supabase
    .from('product_categories')
    .upsert({ id, name, sort_order: nextSort }, { onConflict: 'id' })
    .select('id, name, sort_order')
    .single();

  if (error) {
    const isMissingTable =
      error.code === '42P01' ||
      error.message.includes('product_categories') ||
      error.message.includes('schema cache');
    if (!isMissingTable) {
      throw error;
    }
    const localRecord: CategoryRecord = { id, name, sortOrder: nextSort };
    cachedCategories = mergeCategoryNames([...cachedCategories, localRecord], cachedProducts);
    notifyCategoryListeners();
    return localRecord;
  }

  const created: CategoryRecord = {
    id: (data as DbCategoryRow).id,
    name: (data as DbCategoryRow).name,
    sortOrder: (data as DbCategoryRow).sort_order,
  };
  cachedCategories = mergeCategoryNames([...cachedCategories, created], cachedProducts);
  notifyCategoryListeners();
  return created;
}

export async function updateCategoriesOrderAdmin(ordered: CategoryRecord[]): Promise<CategoryRecord[]> {
  const normalized = ordered.map((cat, idx) => ({
    ...cat,
    sortOrder: idx + 1,
  }));

  const payload = normalized.map(cat => ({
    id: cat.id,
    name: cat.name,
    sort_order: cat.sortOrder,
  }));

  const { error } = await supabase
    .from('product_categories')
    .upsert(payload, { onConflict: 'id' });

  if (error) {
    throw error;
  }

  cachedCategories = normalized;
  notifyCategoryListeners();
  return normalized;
}

export async function setCategoryDisplayAdmin(
  categoryKey: string,
  productIds: string[],
): Promise<string[]> {
  const trimmedIds = Array.from(new Set(productIds)).slice(0, MAX_DISPLAY_PRODUCTS);

  const { error: deleteError } = await supabase
    .from('category_display_products')
    .delete()
    .eq('category_key', categoryKey);

  if (deleteError) {
    throw deleteError;
  }

  if (trimmedIds.length > 0) {
    const rows = trimmedIds.map((productId, index) => ({
      category_key: categoryKey,
      product_id: productId,
      display_order: index + 1,
    }));

    const { error: insertError } = await supabase
      .from('category_display_products')
      .insert(rows);

    if (insertError) {
      throw insertError;
    }
  }

  cachedDisplayMap = {
    ...cachedDisplayMap,
    [categoryKey]: trimmedIds,
  };
  notifyDisplayListeners();
  return trimmedIds;
}

export async function fetchAllProductsAdmin(): Promise<ProductRecord[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    throw error;
  }

  const mapped = (data as DbProductRow[]).map(mapRowToProduct);

  // Prune any orphaned non-core categories in Supabase that have 0 products left
  const usedCategories = new Set(mapped.map(p => p.category.trim().toLowerCase()));
  const coreSet = new Set(DEFAULT_CATEGORIES.map(c => c.toLowerCase()));
  const { data: dbCats } = await supabase
    .from('product_categories')
    .select('id, name, sort_order');

  if (dbCats) {
    const emptyCustomCats = (dbCats as DbCategoryRow[]).filter(
      c => !coreSet.has(c.name.trim().toLowerCase()) && !usedCategories.has(c.name.trim().toLowerCase()),
    );
    for (const emptyCat of emptyCustomCats) {
      await supabase.from('category_display_products').delete().eq('category_key', emptyCat.name);
      await supabase.from('product_categories').delete().eq('id', emptyCat.id);
    }
  }

  cachedCategories = mergeCategoryNames(
    (dbCats as DbCategoryRow[] | null)
      ?.filter(
        c => coreSet.has(c.name.trim().toLowerCase()) || usedCategories.has(c.name.trim().toLowerCase()),
      )
      .map(c => ({ id: c.id, name: c.name, sortOrder: c.sort_order })) || [],
    mapped,
  );
  notifyCategoryListeners();
  await refreshCategoryDisplay();
  return mapped;
}

export async function upsertProductAdmin(product: ProductRecord): Promise<ProductRecord> {
  if (!isSafeAssetUrl(product.image)) {
    throw new Error('Image URL must be a relative path (e.g. /images/...) or an https:// URL.');
  }
  if (product.category.trim()) {
    await createCategoryAdmin(product.category).catch(() => undefined);
  }

  const payload = mapProductToRow(product);
  const { data, error } = await supabase
    .from('products')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error) {
    throw error;
  }

  await Promise.all([
    refreshPublicProducts(),
    refreshCategories(),
    refreshCategoryDisplay(),
  ]);
  return mapRowToProduct(data as DbProductRow);
}

export async function deleteProductAdmin(product: ProductRecord): Promise<void> {
  if (product.isProtected || PROTECTED_PRODUCT_IDS.has(product.id)) {
    throw new Error(
      `"${product.name}" is a protected default product and cannot be permanently deleted. You can pause it instead.`,
    );
  }

  // Delete product row first (cascades to category_display_products)
  const { error } = await supabase.from('products').delete().eq('id', product.id);
  if (error) {
    throw error;
  }

  // Clean up uploaded image in product-images storage bucket if applicable
  const marker = '/storage/v1/object/public/product-images/';
  const idx = product.image.indexOf(marker);
  if (idx !== -1) {
    const filePath = decodeURIComponent(product.image.slice(idx + marker.length).split('?')[0]);
    if (filePath) {
      await supabase.storage.from('product-images').remove([filePath]).catch(() => undefined);
    }
  }

  // If this was the last product in a custom (non-core) category, delete the category from DB
  const isCoreCategory = DEFAULT_CATEGORIES.some(
    c => c.toLowerCase() === product.category.trim().toLowerCase(),
  );
  if (!isCoreCategory && product.category.trim()) {
    const { count } = await supabase
      .from('products')
      .select('id', { count: 'exact', head: true })
      .eq('category', product.category);

    if (count === 0) {
      await supabase
        .from('category_display_products')
        .delete()
        .eq('category_key', product.category);
      await supabase
        .from('product_categories')
        .delete()
        .eq('name', product.category);

      cachedCategories = cachedCategories.filter(
        c => c.name.trim().toLowerCase() !== product.category.trim().toLowerCase(),
      );
      const nextDisplayMap = { ...cachedDisplayMap };
      delete nextDisplayMap[product.category];
      cachedDisplayMap = nextDisplayMap;
      notifyCategoryListeners();
      notifyDisplayListeners();
    }
  }

  await Promise.all([refreshPublicProducts(), refreshCategories(), refreshCategoryDisplay()]);
}

export async function toggleProductActiveAdmin(id: string, isActive: boolean): Promise<void> {
  const { error } = await supabase
    .from('products')
    .update({ is_active: isActive })
    .eq('id', id);

  if (error) {
    throw error;
  }
  await refreshPublicProducts();
}

export async function uploadProductImageAdmin(file: File, productId: string): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (!ALLOWED_IMAGE_TYPES.has(file.type) || !ALLOWED_IMAGE_EXTS.has(ext)) {
    throw new Error('Only JPG, PNG, WebP, or AVIF images are allowed.');
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('Image file must be 5 MB or smaller.');
  }

  const safeId = productId.replace(/[^a-z0-9-_]/gi, '-').toLowerCase() || 'product';
  const filePath = `${safeId}-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('product-images')
    .upload(filePath, file, { upsert: true, contentType: file.type });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
  return data.publicUrl;
}

import { useState } from 'react';
import {
  DEFAULT_CATALOGUE_URL,
  deleteCustomCatalogueAdmin,
  setCatalogueSourceAdmin,
  uploadCustomCatalogueAdmin,
  useCatalogue,
} from '@/lib/catalogueStore';

type Props = {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
};

export function CataloguePdfManager({ onSuccess, onError }: Props) {
  const { settings, catalogueUrl } = useCatalogue();
  const [uploading, setUploading] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const hasCustomPdf = Boolean(settings.customPdfUrl);
  const isCustomActive = settings.activeSource === 'custom' && hasCustomPdf;

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    onError('');
    setUploading(true);
    try {
      await uploadCustomCatalogueAdmin(file);
      onSuccess(`Uploaded "${file.name}" and set it as the active website catalogue.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to upload catalogue PDF.');
    } finally {
      setUploading(false);
    }
  };

  const handleSelectSource = async (source: 'default' | 'custom') => {
    if (source === settings.activeSource) return;
    onError('');
    setSwitching(true);
    try {
      await setCatalogueSourceAdmin(source);
      onSuccess(
        source === 'custom'
          ? 'Website Download Catalogue buttons now serve your uploaded custom PDF.'
          : 'Website Download Catalogue buttons now serve the default catalogue PDF.',
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to switch catalogue source.');
    } finally {
      setSwitching(false);
    }
  };

  const handleDeleteCustom = async () => {
    onError('');
    setDeleting(true);
    try {
      await deleteCustomCatalogueAdmin();
      onSuccess(
        'Uploaded PDF deleted from Supabase. Website downloads have automatically switched back to the default catalogue PDF.',
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to delete uploaded PDF.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <section className="rounded-3xl border border-[#173D32]/15 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#173D32]/12 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A88442]">
              Website Download Settings
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#173D32]">
              Product Catalogue <em>PDF</em>
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#5C4940]">
              Choose whether buyers download the built-in default catalogue or your own uploaded PDF. Deleting the uploaded PDF removes it from Supabase and automatically falls back to the default catalogue.
            </p>
          </div>
          <a
            href={catalogueUrl}
            download="Cholan-Impex-Product-Catalogue.pdf"
            className="rounded-full border border-[#173D32]/25 bg-[#F5F0E6] px-5 py-2.5 text-xs font-semibold text-[#173D32] transition-colors hover:border-[#173D32] hover:bg-white"
          >
            Test Active Download ↓
          </a>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Option 1: Default Catalogue */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
              !isCustomActive
                ? 'border-[#173D32] bg-[#173D32]/4 ring-1 ring-[#173D32]/20'
                : 'border-[#173D32]/15 bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A88442]">
                  Option 1
                </span>
                {!isCustomActive ? (
                  <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-[11px] font-semibold text-emerald-800">
                    Active on Website
                  </span>
                ) : (
                  <span className="rounded-full bg-stone-100 px-3 py-0.5 text-[11px] font-medium text-stone-600">
                    Standby
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-serif text-xl text-[#173D32]">Default Catalogue PDF</h3>
              <p className="mt-1.5 text-sm text-[#5C4940]">
                Built-in Cholan Impex export catalogue (<code>Cholan-Impex-Product-Catalogue.pdf</code>). Always available as fallback.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-[#173D32]/10">
              <button
                type="button"
                disabled={!isCustomActive || switching}
                onClick={() => handleSelectSource('default')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  !isCustomActive
                    ? 'cursor-default bg-[#173D32] text-[#F5F0E6]'
                    : 'border border-[#173D32]/25 bg-white text-[#173D32] hover:bg-[#F5F0E6] disabled:opacity-50'
                }`}
              >
                {!isCustomActive ? 'Currently Selected' : switching ? 'Switching…' : 'Use Default PDF'}
              </button>
              <a
                href={DEFAULT_CATALOGUE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#173D32] underline-offset-4 hover:underline"
              >
                Preview Default ↗
              </a>
            </div>
          </div>

          {/* Option 2: Uploaded Custom PDF */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
              isCustomActive
                ? 'border-[#173D32] bg-[#173D32]/4 ring-1 ring-[#173D32]/20'
                : 'border-[#173D32]/15 bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A88442]">
                  Option 2
                </span>
                {isCustomActive ? (
                  <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-[11px] font-semibold text-emerald-800">
                    Active on Website
                  </span>
                ) : hasCustomPdf ? (
                  <span className="rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-semibold text-amber-900">
                    Uploaded (Inactive)
                  </span>
                ) : (
                  <span className="rounded-full bg-stone-100 px-3 py-0.5 text-[11px] font-medium text-stone-600">
                    No PDF Uploaded
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-serif text-xl text-[#173D32]">Custom Uploaded PDF</h3>

              {hasCustomPdf ? (
                <div className="mt-3 rounded-xl border border-[#173D32]/15 bg-[#F5F0E6]/60 p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C4940]">
                    Uploaded File
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-[#173D32]">
                    {settings.customPdfName || 'Custom-Catalogue.pdf'}
                  </p>
                  {settings.customPdfUrl && (
                    <a
                      href={settings.customPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-xs font-semibold text-[#A88442] hover:underline"
                    >
                      Preview Uploaded PDF ↗
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-1.5 text-sm text-[#5C4940]">
                  Upload one custom PDF catalogue. Once uploaded, you can switch between Default and Custom anytime, or delete it to upload a new one.
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#173D32]/10 pt-4">
              {hasCustomPdf ? (
                <>
                  <button
                    type="button"
                    disabled={isCustomActive || switching}
                    onClick={() => handleSelectSource('custom')}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isCustomActive
                        ? 'cursor-default bg-[#173D32] text-[#F5F0E6]'
                        : 'bg-[#C6A15B] text-[#173D32] hover:bg-[#d6b472] disabled:opacity-50'
                    }`}
                  >
                    {isCustomActive
                      ? 'Currently Selected'
                      : switching
                      ? 'Switching…'
                      : 'Use Uploaded PDF'}
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={handleDeleteCustom}
                    className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
                  >
                    {deleting ? 'Deleting…' : 'Delete Uploaded PDF'}
                  </button>
                </>
              ) : (
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold text-[#173D32] transition-colors hover:bg-[#d6b472]">
                  <span>{uploading ? 'Uploading PDF…' : 'Upload Catalogue PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    disabled={uploading}
                    className="sr-only"
                    onChange={e => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      handleFileChange(file);
                    }}
                  />
                </label>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

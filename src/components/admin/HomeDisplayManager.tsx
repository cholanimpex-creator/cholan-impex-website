import { useEffect, useMemo, useState } from 'react';
import {
  MAX_DISPLAY_PRODUCTS,
  refreshCategoryDisplay,
  setCategoryDisplayAdmin,
  updateCategoriesOrderAdmin,
  type CategoryRecord,
  type DisplaySelectionMap,
  type ProductRecord,
} from '@/lib/productsStore';

type Props = {
  products: ProductRecord[];
  categories: CategoryRecord[];
  displayMap: DisplaySelectionMap;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
};

export function HomeDisplayManager({
  products,
  categories,
  displayMap,
  onSuccess,
  onError,
}: Props) {
  // 1. Category Ordering State (All Products is pinned first and cannot be moved)
  const [orderedCats, setOrderedCats] = useState<CategoryRecord[]>(categories);
  const [draggedCatId, setDraggedCatId] = useState<string | null>(null);
  const [savingCatOrder, setSavingCatOrder] = useState(false);

  // 2. Category Display Product Selection State
  const [selectedTab, setSelectedTab] = useState<string>('All Products');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [draggedProdId, setDraggedProdId] = useState<string | null>(null);
  const [savingDisplay, setSavingDisplay] = useState(false);

  useEffect(() => {
    refreshCategoryDisplay().catch(() => undefined);
  }, []);

  useEffect(() => {
    setOrderedCats(categories);
  }, [categories]);

  const tabOptions = useMemo(
    () => ['All Products', ...orderedCats.map(c => c.name)],
    [orderedCats],
  );

  // Sync selectedIds from saved displayMap when switching tabs or when displayMap updates from DB
  const savedTabIds = useMemo(() => {
    const configured = displayMap[selectedTab];
    if (configured !== undefined) {
      return configured.slice(0, MAX_DISPLAY_PRODUCTS);
    }
    const fallback =
      selectedTab === 'All Products'
        ? products.filter(p => p.isActive).map(p => p.id)
        : products.filter(p => p.isActive && p.category === selectedTab).map(p => p.id);
    return fallback.slice(0, MAX_DISPLAY_PRODUCTS);
  }, [selectedTab, displayMap, products]);

  useEffect(() => {
    setSelectedIds(savedTabIds);
  }, [savedTabIds]);

  const hasUnsavedDisplayChanges = useMemo(
    () =>
      selectedIds.length !== savedTabIds.length ||
      selectedIds.some((id, idx) => id !== savedTabIds[idx]),
    [selectedIds, savedTabIds],
  );

  const productById = useMemo(() => {
    const map = new Map<string, ProductRecord>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  const eligibleProducts = useMemo(() => {
    if (selectedTab === 'All Products') return products;
    return products.filter(p => p.category === selectedTab);
  }, [products, selectedTab]);

  const selectedProducts = useMemo(
    () => selectedIds.map(id => productById.get(id)).filter((p): p is ProductRecord => Boolean(p)),
    [selectedIds, productById],
  );

  const unselectedProducts = useMemo(
    () => eligibleProducts.filter(p => !selectedIds.includes(p.id)),
    [eligibleProducts, selectedIds],
  );

  // Category Reorder Handlers
  const moveCategory = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= orderedCats.length) return;
    setOrderedCats(prev => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleCategoryDrop = (targetId: string) => {
    if (!draggedCatId || draggedCatId === targetId) return;
    setOrderedCats(prev => {
      const fromIndex = prev.findIndex(c => c.id === draggedCatId);
      const toIndex = prev.findIndex(c => c.id === targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    setDraggedCatId(null);
  };

  const handleSaveCategoryOrder = async () => {
    setSavingCatOrder(true);
    onError('');
    try {
      await updateCategoriesOrderAdmin(orderedCats);
      onSuccess('Home page category tab order saved successfully.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save category order.');
    } finally {
      setSavingCatOrder(false);
    }
  };

  // Product Display Selection & Order Handlers
  const handleAddToDisplay = (productId: string) => {
    if (selectedIds.includes(productId)) return;
    if (selectedIds.length >= MAX_DISPLAY_PRODUCTS) {
      onError(
        `Maximum of ${MAX_DISPLAY_PRODUCTS} products can be displayed in "${selectedTab}". Remove one first.`,
      );
      return;
    }
    onError('');
    setSelectedIds(prev => [...prev, productId]);
  };

  const handleRemoveFromDisplay = (productId: string) => {
    setSelectedIds(prev => prev.filter(id => id !== productId));
  };

  const moveSelectedProduct = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= selectedIds.length) return;
    setSelectedIds(prev => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleProductDrop = (targetId: string) => {
    if (!draggedProdId || draggedProdId === targetId) return;
    setSelectedIds(prev => {
      const fromIndex = prev.indexOf(draggedProdId);
      const toIndex = prev.indexOf(targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    setDraggedProdId(null);
  };

  const handleSaveDisplaySelection = async () => {
    setSavingDisplay(true);
    onError('');
    try {
      await setCategoryDisplayAdmin(selectedTab, selectedIds);
      onSuccess(
        `Saved Home page display (${selectedIds.length}/${MAX_DISPLAY_PRODUCTS} products) for "${selectedTab}".`,
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save Home page display selection.');
    } finally {
      setSavingDisplay(false);
    }
  };

  return (
    <div className="mt-8 space-y-8">
      {/* Panel 1: Category Tab Order */}
      <section className="rounded-3xl border border-[#173D32]/15 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#173D32]/12 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A88442]">
              Home Page Navigation
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#173D32]">
              Category Tab Order
            </h2>
            <p className="mt-1 text-sm text-[#5C4940]">
              Drag and drop or use the arrows to reorder category tabs in <strong>Our Export Collection</strong>. <strong>All Products</strong> is permanently pinned first.
            </p>
          </div>
          <button
            type="button"
            disabled={savingCatOrder}
            onClick={handleSaveCategoryOrder}
            className="rounded-full bg-[#173D32] px-5 py-2.5 text-xs font-semibold text-[#F5F0E6] transition-colors hover:bg-[#0F2B23] disabled:opacity-60"
          >
            {savingCatOrder ? 'Saving Order…' : 'Save Category Order'}
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          {/* Pinned All Products */}
          <div className="flex items-center justify-between rounded-2xl border border-[#173D32]/20 bg-[#173D32]/6 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#173D32] text-xs font-bold text-[#F5F0E6]">
                1
              </span>
              <span className="font-semibold text-[#173D32]">All Products</span>
            </div>
            <span className="rounded-full border border-[#173D32]/20 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#173D32]">
              Pinned First
            </span>
          </div>

          {orderedCats.map((cat, index) => (
            <div
              key={cat.id}
              draggable
              onDragStart={() => setDraggedCatId(cat.id)}
              onDragOver={e => e.preventDefault()}
              onDrop={() => handleCategoryDrop(cat.id)}
              className={`flex cursor-grab items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors active:cursor-grabbing ${
                draggedCatId === cat.id
                  ? 'border-[#C6A15B] bg-[#F5F0E6]'
                  : 'border-[#173D32]/15 bg-white hover:border-[#173D32]/35'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm text-[#5C4940]" aria-hidden="true">
                  ⋮⋮
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EAE2D3] text-xs font-bold text-[#173D32]">
                  {index + 2}
                </span>
                <span className="font-medium text-[#173D32]">{cat.name}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveCategory(index, -1)}
                  className="rounded-lg border border-[#173D32]/20 px-2.5 py-1 text-xs font-semibold text-[#173D32] hover:bg-[#F5F0E6] disabled:opacity-35"
                >
                  ↑ Up
                </button>
                <button
                  type="button"
                  disabled={index === orderedCats.length - 1}
                  onClick={() => moveCategory(index, 1)}
                  className="rounded-lg border border-[#173D32]/20 px-2.5 py-1 text-xs font-semibold text-[#173D32] hover:bg-[#F5F0E6] disabled:opacity-35"
                >
                  ↓ Down
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Panel 2: Category Product Selection & Ordering (Max 6) */}
      <section className="rounded-3xl border border-[#173D32]/15 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#173D32]/12 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A88442]">
              Up to {MAX_DISPLAY_PRODUCTS} Products Per Category
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#173D32]">
              Home Page Product Selection &amp; Order
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#5C4940]">
              Choose which products appear on the Home page for each tab and drag to set their display order. Removing a product here only hides it from the Home page collection without deleting it from the database.
            </p>
          </div>
          <button
            type="button"
            disabled={savingDisplay}
            onClick={handleSaveDisplaySelection}
            className={`rounded-full px-6 py-2.5 text-xs font-semibold shadow-xs transition-colors disabled:opacity-60 ${
              hasUnsavedDisplayChanges
                ? 'bg-[#C6A15B] text-[#173D32] hover:bg-[#d6b472]'
                : 'bg-[#173D32] text-[#F5F0E6] hover:bg-[#0F2B23]'
            }`}
          >
            {savingDisplay
              ? 'Saving Selection…'
              : hasUnsavedDisplayChanges
              ? `Save Unsaved Order (${selectedTab})`
              : `Save "${selectedTab}" Display`}
          </button>
        </div>

        {/* Category Selector Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tabOptions.map(tab => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                selectedTab === tab
                  ? 'border-[#173D32] bg-[#173D32] text-[#F5F0E6]'
                  : 'border-[#173D32]/20 bg-[#F5F0E6]/60 text-[#173D32] hover:bg-[#F5F0E6]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Selected for Display */}
          <div className="rounded-2xl border border-[#173D32]/15 bg-[#F5F0E6]/45 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg text-[#173D32]">
                Displayed on Home Page
              </h3>
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                  selectedIds.length >= MAX_DISPLAY_PRODUCTS
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {selectedIds.length} / {MAX_DISPLAY_PRODUCTS} Selected
              </span>
            </div>

            {selectedProducts.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-[#173D32]/25 bg-white/70 p-6 text-center text-sm text-[#5C4940]">
                No products selected for <strong>{selectedTab}</strong>. Add products from the available list on the right.
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {selectedProducts.map((product, idx) => (
                  <div
                    key={product.id}
                    draggable
                    onDragStart={() => setDraggedProdId(product.id)}
                    onDragOver={e => e.preventDefault()}
                    onDrop={() => handleProductDrop(product.id)}
                    className={`flex cursor-grab items-center justify-between gap-3 rounded-xl border bg-white p-3 transition-colors active:cursor-grabbing ${
                      draggedProdId === product.id
                        ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/30'
                        : 'border-[#173D32]/15'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="text-xs text-[#5C4940]" aria-hidden="true">
                        ⋮⋮
                      </span>
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#173D32] text-[11px] font-bold text-[#F5F0E6]">
                        {idx + 1}
                      </span>
                      <img
                        src={product.image}
                        alt={product.alt}
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#173D32]">
                          {product.name}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="text-[#5C4940]">{product.category}</span>
                          {!product.isActive && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
                              Paused (hidden publicly)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSelectedProduct(idx, -1)}
                        title="Move up"
                        className="rounded-md border border-[#173D32]/20 px-2 py-1 text-xs font-semibold text-[#173D32] hover:bg-[#F5F0E6] disabled:opacity-35"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={idx === selectedProducts.length - 1}
                        onClick={() => moveSelectedProduct(idx, 1)}
                        title="Move down"
                        className="rounded-md border border-[#173D32]/20 px-2 py-1 text-xs font-semibold text-[#173D32] hover:bg-[#F5F0E6] disabled:opacity-35"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromDisplay(product.id)}
                        title="Remove from Home page display (keeps product in database)"
                        className="rounded-md border border-stone-300 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Available Products */}
          <div className="rounded-2xl border border-[#173D32]/15 bg-white p-5">
            <h3 className="font-serif text-lg text-[#173D32]">
              Available in {selectedTab}
            </h3>
            <p className="mt-0.5 text-xs text-[#5C4940]">
              Click <strong>+ Display</strong> to include a product in the Home page collection.
            </p>

            {unselectedProducts.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-[#173D32]/20 p-6 text-center text-sm text-[#5C4940]">
                {eligibleProducts.length === 0
                  ? `No products exist in "${selectedTab}" yet.`
                  : 'All available products in this category are already selected.'}
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {unselectedProducts.map(product => {
                  const limitReached = selectedIds.length >= MAX_DISPLAY_PRODUCTS;
                  return (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#173D32]/12 p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.alt}
                          className="h-10 w-10 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#173D32]">
                            {product.name}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="text-[#5C4940]">{product.category}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 font-semibold ${
                                product.isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {product.isActive ? 'Active' : 'Paused'}
                            </span>
                            {product.isProtected && (
                              <span className="rounded-full bg-[#173D32]/10 px-2 py-0.5 font-semibold text-[#173D32]">
                                Protected
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={limitReached}
                        onClick={() => handleAddToDisplay(product.id)}
                        className="shrink-0 rounded-lg bg-[#C6A15B] px-3 py-1.5 text-xs font-semibold text-[#173D32] transition-colors hover:bg-[#d6b472] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        + Display
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

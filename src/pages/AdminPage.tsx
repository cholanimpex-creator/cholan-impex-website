import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Link } from '@/components/Link';
import { Wordmark } from '@/components/Wordmark';
import { HomeDisplayManager } from '@/components/admin/HomeDisplayManager';
import { CataloguePdfManager } from '@/components/admin/CataloguePdfManager';
import { refreshCatalogueSettings } from '@/lib/catalogueStore';
import {
  createCategoryAdmin,
  DEFAULT_CATEGORIES,
  deleteProductAdmin,
  fetchAllProductsAdmin,
  toggleProductActiveAdmin,
  uploadProductImageAdmin,
  upsertProductAdmin,
  useCategories,
  useCategoryDisplay,
  type ProductRecord,
} from '@/lib/productsStore';
import { supabase } from '@/lib/supabase';

const OTHER_CATEGORY_VALUE = '__other__';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createEmptyProduct(nextSortOrder: number, defaultCategory = 'Indian Coffee'): ProductRecord {
  return {
    id: '',
    name: '',
    category: defaultCategory,
    origin: 'India',
    region: '',
    description: '',
    grades: '',
    processingMethods: '',
    moistureContent: '',
    availableSizes: '',
    specifications: '',
    packaging: '',
    moq: '',
    image: '',
    alt: '',
    isActive: true,
    isProtected: false,
    sortOrder: nextSortOrder,
  };
}

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [schemaMissing, setSchemaMissing] = useState(false);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [adminTab, setAdminTab] = useState<'catalogue' | 'display' | 'pdf'>('catalogue');
  const [items, setItems] = useState<ProductRecord[]>([]);
  const { categories, categoryNames, refresh: refreshCategoryStore } = useCategories();
  const { displayMap, refresh: refreshDisplayStore } = useCategoryDisplay();
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [dashboardError, setDashboardError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused'>('all');
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // Editor modal state
  const [editingProduct, setEditingProduct] = useState<ProductRecord | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [idManuallyEdited, setIdManuallyEdited] = useState(false);
  const [isOtherCategory, setIsOtherCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [categoryNotice, setCategoryNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [formError, setFormError] = useState('');

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<ProductRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadAdminData = useCallback(async (activeSession: Session | null) => {
    if (!activeSession) {
      setIsAdmin(null);
      setItems([]);
      setSchemaMissing(false);
      return;
    }

    setLoadingProducts(true);
    setDashboardError('');
    setSchemaMissing(false);

    try {
      const { data: adminRow, error: adminErr } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', activeSession.user.id)
        .maybeSingle();

      if (adminErr) {
        if (adminErr.code === '42P01' || adminErr.message.includes('admin_users')) {
          setSchemaMissing(true);
          setIsAdmin(false);
          return;
        }
        throw adminErr;
      }

      if (!adminRow) {
        setIsAdmin(false);
        return;
      }

      setIsAdmin(true);
      const allProducts = await fetchAllProductsAdmin();
      setItems(allProducts);
      await Promise.all([refreshCategoryStore(), refreshDisplayStore(), refreshCatalogueSettings()]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load admin workspace.';
      setDashboardError(message);
    } finally {
      setLoadingProducts(false);
    }
  }, [refreshCategoryStore, refreshDisplayStore]);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setAuthLoading(false);
      loadAdminData(data.session);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setAuthLoading(false);
      loadAdminData(nextSession);
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [loadAdminData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setLoginError(error.message);
      }
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setEmail('');
    setPassword('');
    setStatusMessage('');
  };

  const availableCategories = useMemo(() => {
    const unique = new Set([
      ...DEFAULT_CATEGORIES,
      ...categoryNames,
      ...items.map(p => p.category).filter(Boolean),
    ]);
    return Array.from(unique);
  }, [categoryNames, items]);

  const filterCategories = useMemo(() => ['All', ...availableCategories], [availableCategories]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter(p => {
      const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && p.isActive) ||
        (statusFilter === 'paused' && !p.isActive);
      const matchesQuery =
        !q ||
        `${p.name} ${p.id} ${p.category} ${p.region} ${p.grades}`.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [items, searchQuery, categoryFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = items.length;
    const active = items.filter(p => p.isActive).length;
    const paused = total - active;
    const catCount = availableCategories.length;
    return { total, active, paused, catCount };
  }, [items, availableCategories]);

  const openCreateModal = () => {
    const nextOrder = items.length > 0 ? Math.max(...items.map(p => p.sortOrder)) + 1 : 1;
    setEditingProduct(createEmptyProduct(nextOrder, availableCategories[0] || 'Indian Coffee'));
    setIsNewProduct(true);
    setIdManuallyEdited(false);
    setIsOtherCategory(false);
    setNewCategoryName('');
    setCategoryNotice('');
    setFormError('');
  };

  const openEditModal = (product: ProductRecord) => {
    setEditingProduct({ ...product, availableSizes: product.availableSizes || '' });
    setIsNewProduct(false);
    setIdManuallyEdited(true);
    setIsOtherCategory(false);
    setNewCategoryName('');
    setCategoryNotice('');
    setFormError('');
  };

  const handleCreateCustomCategory = async () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) {
      setFormError('Please enter a name for the new category.');
      return;
    }

    setFormError('');
    setCreatingCategory(true);
    try {
      const created = await createCategoryAdmin(trimmed);
      setEditingProduct(prev => (prev ? { ...prev, category: created.name } : prev));
      setIsOtherCategory(false);
      setNewCategoryName('');
      setCategoryNotice(`Category "${created.name}" created and selected.`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to create category.');
    } finally {
      setCreatingCategory(false);
    }
  };

  const handleImageUpload = async (file: File | undefined) => {
    if (!file || !editingProduct) return;
    setFormError('');
    setUploadingImage(true);
    try {
      const slug = editingProduct.id || slugify(editingProduct.name) || 'product';
      const publicUrl = await uploadProductImageAdmin(file, slug);
      setEditingProduct(prev => (prev ? { ...prev, image: publicUrl } : prev));
    } catch (err) {
      setFormError(
        err instanceof Error
          ? `Image upload failed: ${err.message}`
          : 'Image upload failed. You can also paste an image URL.',
      );
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const cleanId = slugify(editingProduct.id || editingProduct.name);
    if (!cleanId) {
      setFormError('Please provide a valid Product Name or URL Slug ID.');
      return;
    }

    let resolvedCategory = editingProduct.category.trim();
    if (isOtherCategory) {
      const customTrimmed = newCategoryName.trim();
      if (!customTrimmed) {
        setFormError('Please enter a new category name or pick an existing category.');
        return;
      }
      resolvedCategory = customTrimmed;
    }

    const requiredFields: Array<[string, string]> = [
      ['Product Name', editingProduct.name],
      ['Category', resolvedCategory],
      ['Origin', editingProduct.origin],
      ['Region', editingProduct.region],
      ['Description', editingProduct.description],
      ['Grades', editingProduct.grades],
      ['Processing Methods', editingProduct.processingMethods],
      ['Moisture Content', editingProduct.moistureContent],
      ['Specifications', editingProduct.specifications],
      ['Packaging', editingProduct.packaging],
      ['MOQ', editingProduct.moq],
      ['Image URL', editingProduct.image],
    ];

    const missing = requiredFields.find(([, val]) => !val.trim());
    if (missing) {
      setFormError(`${missing[0]} is required.`);
      return;
    }

    setSaving(true);
    setFormError('');

    try {
      const saved = await upsertProductAdmin({
        ...editingProduct,
        id: cleanId,
        category: resolvedCategory,
        alt: editingProduct.alt.trim() || `${editingProduct.name.trim()} export product`,
      });

      setItems(prev => {
        const exists = prev.some(p => p.id === saved.id);
        const updated = exists ? prev.map(p => (p.id === saved.id ? saved : p)) : [...prev, saved];
        return [...updated].sort((a, b) => a.sortOrder - b.sortOrder);
      });

      setStatusMessage(
        isNewProduct
          ? `Added "${saved.name}" under ${saved.category}.`
          : `Updated "${saved.name}" successfully.`,
      );
      setEditingProduct(null);
      setIsOtherCategory(false);
      setNewCategoryName('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (product: ProductRecord) => {
    const nextState = !product.isActive;
    setTogglingId(product.id);
    setDashboardError('');
    try {
      await toggleProductActiveAdmin(product.id, nextState);
      setItems(prev => prev.map(p => (p.id === product.id ? { ...p, isActive: nextState } : p)));
      setStatusMessage(
        nextState
          ? `"${product.name}" is now Active and visible to buyers on the website.`
          : `"${product.name}" is now Paused temporarily and hidden from the website.`,
      );
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to update product status.');
    } finally {
      setTogglingId(null);
    }
  };

  const handlePauseInsteadOfDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setDeleteTarget(null);
    if (target.isActive) {
      await handleToggleActive(target);
    } else {
      setStatusMessage(`"${target.name}" is already paused.`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    if (deleteTarget.isProtected) {
      setDashboardError(
        `"${deleteTarget.name}" is a protected default product and cannot be permanently deleted.`,
      );
      setDeleteTarget(null);
      return;
    }
    setDeleting(true);
    try {
      await deleteProductAdmin(deleteTarget);
      setItems(prev => prev.filter(p => p.id !== deleteTarget.id));
      setStatusMessage(`Permanently deleted "${deleteTarget.name}" and its associated records from the database.`);
      setDeleteTarget(null);
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to delete product.');
    } finally {
      setDeleting(false);
    }
  };

  const inputClass =
    'mt-1.5 block w-full rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/60 px-3.5 py-2.5 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 transition-colors focus:border-[#173D32] focus:bg-white focus:outline-none';

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F0E6] px-6 text-[#173D32]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#173D32]/20 border-t-[#173D32]" />
          <p className="mt-4 text-sm font-medium text-[#5C4940]">Verifying admin session…</p>
        </div>
      </div>
    );
  }

  // 1. Login Screen
  if (!session) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#F5F0E6] px-6 py-10">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-3">
            <Wordmark />
          </Link>
          <Link
            to="/"
            className="rounded-full border border-[#173D32]/20 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#173D32] transition-colors hover:border-[#173D32] hover:bg-white"
          >
            ← Back to Website
          </Link>
        </div>

        <div className="mx-auto my-12 w-full max-w-md rounded-3xl border border-[#173D32]/15 bg-white p-8 shadow-[0_24px_50px_-20px_rgba(23,61,50,0.2)] sm:p-10">
          <span className="inline-block rounded-full bg-[#173D32]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#173D32]">
            Admin Portal
          </span>
          <h1 className="mt-4 font-serif text-3xl text-[#173D32]">
            Cholan Impex <em>Catalogue</em>
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#5C4940]">
            Sign in with your authorized Supabase admin account to add products, create categories, pause listings, or update specifications.
          </p>

          {loginError && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                placeholder="admin@cholanimpex.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/60 py-2.5 pl-3.5 pr-16 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 transition-colors focus:border-[#173D32] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5C4940] hover:text-[#173D32]"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#173D32] px-6 py-3 text-sm font-semibold text-[#F5F0E6] shadow-sm transition-all hover:bg-[#0F2B23] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loginLoading ? 'Signing in…' : 'Sign In to Admin Dashboard'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#5C4940]">
          Protected by Supabase Authentication &amp; Row-Level Security
        </p>
      </div>
    );
  }

  // 2. Signed in, but database schema missing or user not in admin_users
  if (isAdmin === false) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F0E6] px-6 py-12">
        <div className="w-full max-w-xl rounded-3xl border border-[#173D32]/15 bg-white p-8 shadow-lg sm:p-10">
          <span className="inline-block rounded-full bg-[#C6A15B]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38271F]">
            {schemaMissing ? 'Service Unavailable' : 'Access Denied'}
          </span>
          <h1 className="mt-4 font-serif text-3xl text-[#173D32]">
            {schemaMissing ? 'Admin Workspace Unavailable' : 'Account Not Authorized'}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#5C4940]">
            {schemaMissing ? (
              <>
                The admin catalogue service is not initialized yet. Please contact the site
                administrator.
              </>
            ) : (
              <>
                You are signed in as <strong>{session.user.email}</strong>, but this account does not
                have administrator privileges. Please sign in with an authorized admin account or
                contact the site owner.
              </>
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => loadAdminData(session)}
              className="rounded-full bg-[#173D32] px-5 py-2.5 text-sm font-semibold text-[#F5F0E6] hover:bg-[#0F2B23]"
            >
              Re-check Access
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full border border-[#173D32]/25 px-5 py-2.5 text-sm font-semibold text-[#173D32] hover:bg-[#173D32]/5"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="ml-auto text-sm font-medium text-[#5C4940] hover:text-[#173D32]"
            >
              Return to Website →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#173D32]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#173D32]/12 bg-[#173D32] text-[#F5F0E6]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-14">
          <div className="flex items-center gap-4">
            <Link to="/" className="inline-flex items-center">
              <Wordmark light />
            </Link>
            <span className="hidden rounded-full border border-[#C6A15B]/40 bg-[#C6A15B]/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6A15B] sm:inline-block">
              Product Admin
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden text-xs text-[#E5DEC9] md:inline">{session.user.email}</span>
            <Link
              to="/products"
              className="rounded-full border border-[#F5F0E6]/25 px-4 py-2 text-xs font-semibold text-[#F5F0E6] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
            >
              View Live Catalogue ↗
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full bg-[#C6A15B] px-4 py-2 text-xs font-semibold text-[#173D32] transition-colors hover:bg-[#d6b472]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] px-6 py-10 lg:px-14">
        {/* Heading + Primary Action */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A88442]">
              Catalogue Management
            </p>
            <h1 className="mt-1 font-serif text-4xl text-[#173D32]">
              Export <em>Products</em>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#5C4940]">
              Add new products, organize categories, temporarily pause seasonal items, or remove discontinued listings. Every change syncs live with your website.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => loadAdminData(session)}
              disabled={loadingProducts}
              className="min-h-11 rounded-full border border-[#173D32]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#173D32] transition-colors hover:border-[#173D32] disabled:opacity-50"
            >
              {loadingProducts ? 'Syncing…' : 'Sync Catalogue'}
            </button>
            <button
              type="button"
              onClick={openCreateModal}
              className="min-h-11 rounded-full bg-[#173D32] px-6 py-2.5 text-sm font-semibold text-[#F5F0E6] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0F2B23]"
            >
              + Add New Product
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Products', value: stats.total, hint: 'In catalogue' },
            { label: 'Active (Live)', value: stats.active, hint: 'Visible to buyers' },
            { label: 'Paused Temporarily', value: stats.paused, hint: 'Hidden from site' },
            { label: 'Categories', value: stats.catCount, hint: 'Dynamic filters' },
          ].map(card => (
            <div
              key={card.label}
              className="rounded-2xl border border-[#173D32]/12 bg-white px-5 py-4 shadow-2xs"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4940]">
                {card.label}
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <p className="font-serif text-3xl text-[#173D32]">{card.value}</p>
                <span className="text-xs text-[#5C4940]/80">{card.hint}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Alerts */}
        {statusMessage && (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#173D32]/20 bg-white px-5 py-3.5 text-sm text-[#173D32] shadow-2xs">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" />
              <span>{statusMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="text-xs font-semibold uppercase tracking-wider text-[#5C4940] hover:text-[#173D32]"
            >
              Dismiss
            </button>
          </div>
        )}

        {dashboardError && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3.5 text-sm text-red-800"
          >
            {dashboardError}
          </div>
        )}

        {/* Workspace Mode Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#173D32]/12 pb-3">
          <button
            type="button"
            onClick={() => setAdminTab('catalogue')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
              adminTab === 'catalogue'
                ? 'bg-[#173D32] text-[#F5F0E6] shadow-xs'
                : 'border border-[#173D32]/20 bg-white text-[#173D32] hover:bg-[#F5F0E6]'
            }`}
          >
            All Catalogue Products ({stats.total})
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('display')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
              adminTab === 'display'
                ? 'bg-[#173D32] text-[#F5F0E6] shadow-xs'
                : 'border border-[#173D32]/20 bg-white text-[#173D32] hover:bg-[#F5F0E6]'
            }`}
          >
            Home Page Display &amp; Category Order
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('pdf')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
              adminTab === 'pdf'
                ? 'bg-[#173D32] text-[#F5F0E6] shadow-xs'
                : 'border border-[#173D32]/20 bg-white text-[#173D32] hover:bg-[#F5F0E6]'
            }`}
          >
            Catalogue PDF
          </button>
        </div>

        {adminTab === 'pdf' ? (
          <CataloguePdfManager
            onSuccess={msg => {
              setDashboardError('');
              setStatusMessage(msg);
            }}
            onError={err => setDashboardError(err)}
          />
        ) : adminTab === 'display' ? (
          <HomeDisplayManager
            products={items}
            categories={categories}
            displayMap={displayMap}
            onSuccess={msg => {
              setDashboardError('');
              setStatusMessage(msg);
            }}
            onError={err => setDashboardError(err)}
          />
        ) : (
          <>
            {/* Filter & Search Toolbar */}
        <div className="mt-8 space-y-4 rounded-2xl border border-[#173D32]/12 bg-white/80 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Status Filter */}
            <div className="inline-flex rounded-full border border-[#173D32]/15 bg-[#F5F0E6]/70 p-1">
              {(
                [
                  { id: 'all', label: `All (${stats.total})` },
                  { id: 'active', label: `Active (${stats.active})` },
                  { id: 'paused', label: `Paused (${stats.paused})` },
                ] as const
              ).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    statusFilter === tab.id
                      ? 'bg-[#173D32] text-[#F5F0E6] shadow-2xs'
                      : 'text-[#5C4940] hover:text-[#173D32]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Search by name, grade, region…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="min-h-10 w-full rounded-xl border border-[#173D32]/20 bg-white px-4 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 focus:border-[#173D32] focus:outline-none sm:w-72"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#173D32]/10 pt-3">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4940]">
              Category:
            </span>
            {filterCategories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                  categoryFilter === cat
                    ? 'border-[#173D32] bg-[#173D32] text-[#F5F0E6]'
                    : 'border-[#173D32]/20 bg-white text-[#173D32] hover:border-[#173D32]/45'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products List */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-[#173D32]/15 bg-white shadow-xs">
          {loadingProducts && items.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#5C4940]">
              Loading products from Supabase…
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-serif text-2xl text-[#173D32]">No products match your filter</p>
              <p className="mt-2 text-sm text-[#5C4940]">
                Try clearing the search or status filter, or add a new export product.
              </p>
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 rounded-full bg-[#173D32] px-5 py-2.5 text-xs font-semibold text-[#F5F0E6] hover:bg-[#0F2B23]"
              >
                + Add New Product
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#173D32]/12 bg-[#EAE2D3]/55 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4940]">
                      <th className="px-5 py-3.5">Product</th>
                      <th className="px-4 py-3.5">Category &amp; Origin</th>
                      <th className="px-4 py-3.5">Grades &amp; MOQ</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#173D32]/10">
                    {filteredItems.map(product => {
                      const isToggling = togglingId === product.id;
                      return (
                        <tr
                          key={product.id}
                          className={`transition-colors hover:bg-[#F5F0E6]/45 ${
                            !product.isActive ? 'bg-stone-50/70' : ''
                          }`}
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3.5">
                              <img
                                src={product.image}
                                alt={product.alt}
                                className={`h-14 w-14 shrink-0 rounded-xl border border-[#173D32]/12 bg-[#EAE2D3] object-cover ${
                                  !product.isActive ? 'opacity-65 grayscale-[30%]' : ''
                                }`}
                              />
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-semibold text-[#173D32]">{product.name}</p>
                                  {product.isProtected && (
                                    <span className="rounded-full border border-[#173D32]/25 bg-[#173D32]/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#173D32]">
                                      Protected Default
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs text-[#5C4940]">
                                  /{product.id} · Order #{product.sortOrder}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-block rounded-full bg-[#173D32]/8 px-2.5 py-0.5 text-xs font-medium text-[#173D32]">
                              {product.category}
                            </span>
                            <p className="mt-1 max-w-xs truncate text-xs text-[#5C4940]">
                              {product.origin} · {product.region}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <p className="max-w-xs truncate font-medium text-[#38271F]">
                              {product.grades}
                            </p>
                            <p className="mt-0.5 max-w-xs truncate text-xs text-[#5C4940]">
                              {product.moq}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                product.isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  product.isActive ? 'bg-emerald-600' : 'bg-amber-600'
                                }`}
                              />
                              {product.isActive ? 'Active' : 'Paused'}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                disabled={isToggling}
                                onClick={() => handleToggleActive(product)}
                                title={
                                  product.isActive
                                    ? 'Temporarily pause this product on the website'
                                    : 'Resume and publish this product on the website'
                                }
                                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                                  product.isActive
                                    ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                                    : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                }`}
                              >
                                {isToggling
                                  ? 'Updating…'
                                  : product.isActive
                                  ? 'Pause'
                                  : 'Resume'}
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditModal(product)}
                                className="rounded-lg bg-[#173D32] px-3 py-1.5 text-xs font-semibold text-[#F5F0E6] hover:bg-[#0F2B23]"
                              >
                                Edit
                              </button>
                              {product.isActive && (
                                <Link
                                  to={`/products/${product.id}`}
                                  className="rounded-lg border border-[#173D32]/15 px-3 py-1.5 text-xs font-medium text-[#173D32] hover:bg-[#173D32]/5"
                                >
                                  View
                                </Link>
                              )}
                              {!product.isProtected ? (
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget(product)}
                                  className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                                >
                                  Delete
                                </button>
                              ) : (
                                <span
                                  title="Default product is permanently protected from deletion. You can pause it instead."
                                  className="cursor-not-allowed rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-[11px] font-medium text-stone-400"
                                >
                                  Protected
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List */}
              <div className="divide-y divide-[#173D32]/10 md:hidden">
                {filteredItems.map(product => {
                  const isToggling = togglingId === product.id;
                  return (
                    <div key={product.id} className="space-y-3 p-4">
                      <div className="flex items-start gap-3">
                        <img
                          src={product.image}
                          alt={product.alt}
                          className={`h-16 w-16 shrink-0 rounded-xl border border-[#173D32]/12 bg-[#EAE2D3] object-cover ${
                            !product.isActive ? 'opacity-65' : ''
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-[#173D32]">{product.name}</p>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                product.isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {product.isActive ? 'Active' : 'Paused'}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-xs text-[#5C4940]">{product.category}</span>
                            {product.isProtected && (
                              <span className="rounded-full border border-[#173D32]/25 bg-[#173D32]/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#173D32]">
                                Protected
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[#5C4940]">{product.grades}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={isToggling}
                          onClick={() => handleToggleActive(product)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                            product.isActive
                              ? 'border-amber-300 bg-amber-50 text-amber-900'
                              : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {isToggling ? 'Updating…' : product.isActive ? 'Pause' : 'Resume'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="rounded-lg bg-[#173D32] px-3 py-1.5 text-xs font-semibold text-[#F5F0E6]"
                        >
                          Edit
                        </button>
                        {!product.isProtected && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(product)}
                            className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
          </>
        )}
      </div>

      {/* Create / Edit Modal */}
      {editingProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0F2B23]/65 p-4 backdrop-blur-xs sm:p-8"
        >
          <div className="my-4 w-full max-w-3xl rounded-3xl border border-[#173D32]/15 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#173D32]/12 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A88442]">
                  {isNewProduct ? 'New Catalogue Item' : 'Edit Catalogue Item'}
                </p>
                <h2 id="product-modal-title" className="mt-1 font-serif text-2xl text-[#173D32]">
                  {isNewProduct ? 'Add Export Product' : editingProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-full border border-[#173D32]/15 px-3 py-1 text-xs font-semibold text-[#5C4940] hover:bg-[#F5F0E6]"
              >
                Close ✕
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-6">
              {/* Section 1: Basic Info & Category */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={e => {
                      const nextName = e.target.value;
                      setEditingProduct(prev =>
                        prev
                          ? {
                              ...prev,
                              name: nextName,
                              id:
                                isNewProduct && !idManuallyEdited ? slugify(nextName) : prev.id,
                            }
                          : prev,
                      );
                    }}
                    placeholder="e.g. Tellicherry Black Pepper"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    URL Slug ID *
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isNewProduct}
                    value={editingProduct.id}
                    onChange={e => {
                      setIdManuallyEdited(true);
                      setEditingProduct(prev =>
                        prev ? { ...prev, id: slugify(e.target.value) } : prev,
                      );
                    }}
                    placeholder="e.g. black-pepper"
                    className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
                  />
                </div>

                {/* Category Dropdown + "Other" Creator */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="product-category-select"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]"
                  >
                    Category *
                  </label>
                  <select
                    id="product-category-select"
                    value={isOtherCategory ? OTHER_CATEGORY_VALUE : editingProduct.category}
                    onChange={e => {
                      const selected = e.target.value;
                      setCategoryNotice('');
                      if (selected === OTHER_CATEGORY_VALUE) {
                        setIsOtherCategory(true);
                      } else {
                        setIsOtherCategory(false);
                        setNewCategoryName('');
                        setEditingProduct(prev =>
                          prev ? { ...prev, category: selected } : prev,
                        );
                      }
                    }}
                    className={inputClass}
                  >
                    {availableCategories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value={OTHER_CATEGORY_VALUE}>Other (Create New Category…)</option>
                  </select>

                  {categoryNotice && (
                    <p className="mt-1.5 text-xs font-medium text-emerald-700">{categoryNotice}</p>
                  )}

                  {isOtherCategory && (
                    <div className="mt-3 rounded-2xl border border-[#C6A15B]/45 bg-[#F5F0E6]/75 p-4">
                      <label
                        htmlFor="new-category-input"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]"
                      >
                        New Category Name *
                      </label>
                      <p className="mt-0.5 text-xs text-[#5C4940]">
                        Enter a new category name (e.g. Black Pepper, Turmeric, Organic Tea) to add it to the catalogue.
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <input
                          id="new-category-input"
                          type="text"
                          value={newCategoryName}
                          onChange={e => setNewCategoryName(e.target.value)}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleCreateCustomCategory();
                            }
                          }}
                          placeholder="e.g. Black Pepper"
                          className="min-w-0 flex-1 rounded-xl border border-[#173D32]/25 bg-white px-3.5 py-2 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 focus:border-[#173D32] focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={creatingCategory}
                          onClick={handleCreateCustomCategory}
                          className="rounded-xl bg-[#C6A15B] px-4 py-2 text-xs font-semibold text-[#173D32] transition-colors hover:bg-[#d6b472] disabled:opacity-60"
                        >
                          {creatingCategory ? 'Creating…' : 'Create Category'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Origin *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.origin}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, origin: e.target.value } : prev,
                      )
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingProduct.sortOrder}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, sortOrder: Number(e.target.value) || 0 } : prev,
                      )
                    }
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Growing Region *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.region}
                    onChange={e =>
                      setEditingProduct(prev => (prev ? { ...prev, region: e.target.value } : prev))
                    }
                    placeholder="e.g. Wayanad & Idukki (Kerala) · Western Ghats"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Overview Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProduct.description}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, description: e.target.value } : prev,
                      )
                    }
                    placeholder="Concise buyer-facing summary of aroma, cup profile, or export quality."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Section 2: Export Specifications */}
              <div className="grid gap-4 border-t border-[#173D32]/12 pt-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Grades *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.grades}
                    onChange={e =>
                      setEditingProduct(prev => (prev ? { ...prev, grades: e.target.value } : prev))
                    }
                    placeholder="e.g. TGSEB · TGEB · MG1"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Moisture Content *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.moistureContent}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, moistureContent: e.target.value } : prev,
                      )
                    }
                    placeholder="e.g. 11.0% max"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Processing Methods *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.processingMethods}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, processingMethods: e.target.value } : prev,
                      )
                    }
                    placeholder="e.g. Sun-dried, machine cleaned, optical sorted"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Available Sizes (Optional)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.availableSizes || ''}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, availableSizes: e.target.value } : prev,
                      )
                    }
                    placeholder="e.g. 6 mm · 7 mm · 8 mm"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Technical Specifications *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editingProduct.specifications}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, specifications: e.target.value } : prev,
                      )
                    }
                    placeholder="Quality standards, lab testing, or pre-shipment inspection details."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Packaging Options *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.packaging}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, packaging: e.target.value } : prev,
                      )
                    }
                    placeholder="e.g. 25 kg / 50 kg PP or jute bags"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                    Minimum Order Quantity (MOQ) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.moq}
                    onChange={e =>
                      setEditingProduct(prev => (prev ? { ...prev, moq: e.target.value } : prev))
                    }
                    placeholder="e.g. LCL from 500 kg · 20 ft FCL"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Section 3: Media & Visibility */}
              <div className="grid gap-4 border-t border-[#173D32]/12 pt-5 sm:grid-cols-[128px_1fr]">
                <div className="overflow-hidden rounded-2xl border border-[#173D32]/15 bg-[#EAE2D3]">
                  {editingProduct.image ? (
                    <img
                      src={editingProduct.image}
                      alt={editingProduct.alt || editingProduct.name}
                      className="h-32 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-32 items-center justify-center px-2 text-center text-xs text-[#5C4940]">
                      Image preview
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                      Product Image URL or Upload *
                    </label>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      <input
                        type="text"
                        required
                        value={editingProduct.image}
                        onChange={e =>
                          setEditingProduct(prev =>
                            prev ? { ...prev, image: e.target.value } : prev,
                          )
                        }
                        placeholder="https://… or upload an image file"
                        className="min-w-0 flex-1 rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/60 px-3.5 py-2 text-sm text-[#173D32] focus:border-[#173D32] focus:bg-white focus:outline-none"
                      />
                      <label className="inline-flex cursor-pointer items-center rounded-xl border border-[#173D32]/25 bg-white px-4 py-2 text-xs font-semibold text-[#173D32] hover:bg-[#F5F0E6]">
                        {uploadingImage ? 'Uploading…' : 'Upload Photo'}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImage}
                          className="sr-only"
                          onChange={e => handleImageUpload(e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                      Image Alt Text
                    </label>
                    <input
                      type="text"
                      value={editingProduct.alt}
                      onChange={e =>
                        setEditingProduct(prev => (prev ? { ...prev, alt: e.target.value } : prev))
                      }
                      placeholder="Descriptive alt text for accessibility & SEO"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#173D32]/12 pt-5">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#173D32]">
                  <input
                    type="checkbox"
                    checked={editingProduct.isActive}
                    onChange={e =>
                      setEditingProduct(prev =>
                        prev ? { ...prev, isActive: e.target.checked } : prev,
                      )
                    }
                    className="h-4 w-4 rounded accent-[#173D32]"
                  />
                  <span>
                    {editingProduct.isActive
                      ? 'Active — visible on public website'
                      : 'Paused — saved as hidden from buyers'}
                  </span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="rounded-full border border-[#173D32]/20 px-5 py-2.5 text-sm font-medium text-[#173D32] hover:bg-[#F5F0E6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploadingImage}
                    className="rounded-full bg-[#173D32] px-6 py-2.5 text-sm font-semibold text-[#F5F0E6] shadow-sm hover:bg-[#0F2B23] disabled:opacity-60"
                  >
                    {saving ? 'Saving…' : isNewProduct ? 'Create Product' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2B23]/65 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#173D32]/15 bg-white p-7 shadow-2xl">
            <h3 className="font-serif text-2xl text-[#173D32]">Remove Product?</h3>
            <p className="mt-2 text-sm leading-6 text-[#5C4940]">
              Are you sure you want to permanently remove <strong>{deleteTarget.name}</strong>? If
              you only want to hide it from buyers temporarily, you can pause it instead and resume
              anytime.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-[#173D32]/20 px-4 py-2 text-sm font-medium text-[#173D32] hover:bg-[#F5F0E6]"
              >
                Cancel
              </button>
              {deleteTarget.isActive && (
                <button
                  type="button"
                  onClick={handlePauseInsteadOfDelete}
                  className="rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
                >
                  Pause Temporarily
                </button>
              )}
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="rounded-full bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60"
              >
                {deleting ? 'Removing…' : 'Remove Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

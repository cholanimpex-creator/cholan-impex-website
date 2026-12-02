import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { useCategories, useProducts } from '@/lib/productsStore';

export function CatalogueSection() {
  const { products } = useProducts();
  const { categoryNames } = useCategories();
  const [filter, setFilter] = useState('All Products');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(8);

  const categories = useMemo(
    () => [
      'All Products',
      ...Array.from(new Set([...categoryNames, ...products.map(p => p.category).filter(Boolean)])),
    ],
    [categoryNames, products],
  );

  const filtered = products.filter(
    p =>
      (filter === 'All Products' || p.category === filter) &&
      `${p.name} ${p.origin} ${p.region} ${p.grades}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-14">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
        <div aria-label="Product categories" className="flex flex-wrap gap-2.5">
          {categories.map(c => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => {
                setFilter(c);
                setLimit(8);
              }}
              className={`min-h-10 rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                filter === c
                  ? 'border-[#173D32] bg-[#173D32] text-[#F5F0E6] shadow-xs'
                  : 'border-[#173D32]/20 bg-white/85 text-[#173D32] hover:border-[#173D32]/45 hover:bg-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2 rounded-xl border border-[#173D32]/20 bg-white px-3.5 shadow-2xs focus-within:border-[#173D32]">
          <span className="sr-only">Search products</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 shrink-0 text-[#5C4940]"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="9" r="6" />
            <path d="m14 14 3.5 3.5" />
          </svg>
          <input
            type="search"
            placeholder="Search products or grades…"
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setLimit(8);
            }}
            className="w-56 bg-transparent py-2 text-sm text-[#173D32] placeholder:text-[#5C4940]/75 focus:outline-none sm:w-64"
          />
        </label>
      </div>
      <p className="mb-6 text-sm text-[#5C4940]" aria-live="polite">
        {filtered.length} products
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, limit).map((p, i) => (
          <Reveal key={p.id} variant="up" delay={(i % 3) * 75} className="flex">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
      {!filtered.length && (
        <div className="rounded-2xl border border-[#173D32]/15 bg-white p-10 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.12)]">
          <h3 className="font-serif text-3xl text-[#173D32]">
            {filter === 'Custom Spices' ? 'Custom Spices Sourced to Your Specification' : 'No matching products.'}
          </h3>
          <p className="my-5 max-w-xl text-[15px] leading-7 text-[#5C4940]">
            We source custom Indian spices, coffee, and cardamom to buyer specifications. Share your requirements with our export desk.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button to="/quote?product=Custom%20Spices">Request Custom Spices Quote</Button>
            <Button to="/sourcing" outline>
              Explore Sourcing &amp; Export
            </Button>
          </div>
        </div>
      )}
      {filtered.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + 8)}
          className="mx-auto mt-10 block min-h-12 rounded-full border border-[#173D32]/30 bg-white/85 px-8 text-sm font-medium text-[#173D32] transition-colors hover:border-[#173D32] hover:bg-[#173D32] hover:text-[#F5F0E6]"
        >
          Load more products
        </button>
      )}
    </section>
  );
}

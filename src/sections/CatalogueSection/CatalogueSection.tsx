import { useState } from 'react';
import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { products } from '@/data/products';

export function CatalogueSection() {
  const [filter, setFilter] = useState('All Products');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(8);
  const filtered = products.filter(
    p =>
      (filter === 'All Products' || p.category === filter) &&
      `${p.name} ${p.origin} ${p.grades}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-14">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
        <div aria-label="Product categories" className="flex flex-wrap gap-2.5">
          {['All Products', 'Coffee', 'Cardamom', 'Other Spices', 'Custom-Sourced Products'].map(c => (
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
                  ? 'border-[#b9652c] bg-[#b9652c] text-white shadow-xs'
                  : 'border-[#105762]/20 bg-white/85 text-[#105762] hover:border-[#105762]/45 hover:bg-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2 rounded-xl border border-[#105762]/20 bg-white px-3.5 shadow-2xs focus-within:border-[#105762]">
          <span className="sr-only">Search products</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 shrink-0 text-[#56615c]"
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
            placeholder="Search the collection…"
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setLimit(8);
            }}
            className="w-56 bg-transparent py-2 text-sm text-[#105762] placeholder:text-[#56615c]/75 focus:outline-none sm:w-64"
          />
        </label>
      </div>
      <p className="mb-6 text-sm text-[#56615c]" aria-live="polite">
        {filtered.length} products
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.slice(0, limit).map((p, i) => (
          <Reveal key={p.id} variant="up" delay={(i % 4) * 75} className="flex">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
      {!filtered.length && (
        <div className="rounded-2xl border border-[#105762]/15 bg-white p-10 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.12)]">
          <h3 className="font-serif text-3xl text-[#105762]">
            {filter === 'Custom-Sourced Products' ? 'Your next product starts with a conversation.' : 'No matching products.'}
          </h3>
          <p className="my-5 max-w-xl text-[15px] leading-7 text-[#56615c]">
            We source to buyer requirements across India. Share your product specifications with us.
          </p>
          <Button to="/sourcing">Explore custom sourcing</Button>
        </div>
      )}
      {filtered.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + 8)}
          className="mx-auto mt-10 block min-h-12 rounded-full border border-[#105762]/30 bg-white/85 px-8 text-sm font-medium text-[#105762] transition-colors hover:border-[#105762] hover:bg-[#105762] hover:text-white"
        >
          Load more products
        </button>
      )}
    </section>
  );
}

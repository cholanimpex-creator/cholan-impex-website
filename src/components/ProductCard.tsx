import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';
import { Photo } from '@/components/Photo';
import type { Product } from '@/data/products';

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-[#105762]/12 bg-white p-4 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(16,87,98,0.24)]">
      <Link to={`/products/${p.id}`} className="block overflow-hidden rounded-xl bg-[#eeeee5]">
        <Photo src={p.image} alt={p.name} className="aspect-[1.28] w-full transition-transform duration-700 group-hover:scale-105" />
      </Link>
      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium tracking-[0.04em] text-[#56615c]">{p.origin}</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#105762]/20 bg-[#faf8f2] px-2.5 py-0.5 text-[11px] font-medium text-[#105762]">
          <span aria-hidden="true" className="text-[#b9652c]">
            ✦
          </span>
          {p.category}
        </span>
      </div>
      <Link to={`/products/${p.id}`} className="mt-3 block">
        <h3 className="font-serif text-[22px] leading-snug text-[#105762] transition-colors group-hover:text-[#b9652c]">{p.name}</h3>
      </Link>
      <p className="mt-2 text-[13px] leading-5 text-[#56615c]">{p.description}</p>
      <p className="mt-2.5 text-[12px] font-medium text-[#105762]/85">{p.grades}</p>
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-3 border-t border-[#105762]/10 pt-3.5">
          <Link
            to={`/products/${p.id}`}
            className="inline-flex min-h-9 items-center gap-1.5 text-[12px] font-medium text-[#105762] transition-colors hover:text-[#b9652c]"
          >
            <span>View Specs</span>
            <Arrow className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={`/contact?product=${p.id}`}
            className="inline-flex min-h-9 items-center justify-center rounded-full bg-[#b9652c] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#985022]"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </article>
  );
}

import { useState } from 'react';
import { Arrow } from '@/components/Arrow';
import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { products } from '@/data/products';
import { companyInfo } from '@/data/site';

export function CollectionSection() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const categories = ['All Products', 'Indian Coffee', 'Cardamom', 'Spices'];
  const visible = products.filter(p => activeCategory === 'All Products' || p.category === activeCategory);
  const gridCols =
    visible.length === 1
      ? 'mx-auto max-w-[340px] grid-cols-1'
      : visible.length === 2
      ? 'mx-auto max-w-[700px] sm:grid-cols-2'
      : visible.length === 3
      ? 'mx-auto max-w-[1060px] sm:grid-cols-2 lg:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section className="bg-[#EAE2D3] py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-14">
        <Reveal variant="up">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow center>Our export collection</Eyebrow>
            <h2 className="text-[#173D32]">
              Products of <em>Distinction</em>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-[#38271F]">
              Export grade Indian coffee, green cardamom, and South Indian spices prepared to international buyer specifications.
            </p>
            <div role="tablist" aria-label="Filter core collection" className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-10 rounded-full border px-5 py-2 text-[13px] font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? 'border-[#173D32] bg-[#173D32] text-[#F5F0E6] shadow-xs'
                      : 'border-[#173D32]/20 bg-white/85 text-[#173D32] hover:border-[#173D32]/45 hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
        <div className={`mt-12 grid gap-6 ${gridCols}`}>
          {visible.map((p, i) => (
            <Reveal key={p.id} variant="up" delay={i * 80} className="flex">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <Reveal variant="up" delay={160}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button to="/products" outline>
              Explore All Products
            </Button>
            <a
              href={companyInfo.catalogueUrl}
              download="Cholan-Impex-Product-Catalogue.pdf"
              className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#C6A15B] px-7 py-3 text-sm font-semibold text-[#173D32] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d6b472] hover:shadow-md"
            >
              <span>Download Catalogue (PDF)</span>
              <Arrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

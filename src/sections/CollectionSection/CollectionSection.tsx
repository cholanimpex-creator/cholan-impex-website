import { useState } from 'react';
import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { products } from '@/data/products';

export function CollectionSection() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const categories = ['All Products', 'Coffee', 'Cardamom', 'Other Spices'];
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
    <section className="bg-[#eeeee5] py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-14">
        <Reveal variant="up">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow center>Our core collection</Eyebrow>
            <h2 className="text-[#105762]">
              Products of <em>Distinction</em>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-[#56615c]">
              Carefully sourced. Quality focused. Ready for global markets.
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
                      ? 'border-[#b9652c] bg-[#b9652c] text-white shadow-xs'
                      : 'border-[#105762]/20 bg-white/85 text-[#105762] hover:border-[#105762]/45 hover:bg-white'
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
          <div className="mt-12 flex justify-center">
            <Button to="/products" outline>
              View All Products
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

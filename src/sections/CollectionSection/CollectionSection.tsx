import { useMemo, useState } from 'react';
import { Arrow } from '@/components/Arrow';
import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import {
  MAX_DISPLAY_PRODUCTS,
  useCategories,
  useCategoryDisplay,
  useProducts,
  type ProductRecord,
} from '@/lib/productsStore';
import { useCatalogue } from '@/lib/catalogueStore';

export function CollectionSection() {
  const { products } = useProducts();
  const { categoryNames } = useCategories();
  const { displayMap } = useCategoryDisplay();
  const { catalogueUrl } = useCatalogue();
  const [activeCategory, setActiveCategory] = useState('All Products');

  const categories = useMemo(
    () => [
      'All Products',
      ...Array.from(new Set([...categoryNames, ...products.map(p => p.category).filter(Boolean)])),
    ],
    [categoryNames, products],
  );

  const currentCategory = categories.includes(activeCategory) ? activeCategory : 'All Products';

  const visible = useMemo(() => {
    const activeById = new Map<string, ProductRecord>();
    for (const p of products) {
      if (p.isActive) {
        activeById.set(p.id, p);
      }
    }

    const configuredIds = displayMap[currentCategory];
    if (configuredIds !== undefined) {
      const selected: ProductRecord[] = [];
      for (const pid of configuredIds) {
        const prod = activeById.get(pid);
        if (prod && (currentCategory === 'All Products' || prod.category === currentCategory)) {
          selected.push(prod);
        }
        if (selected.length >= MAX_DISPLAY_PRODUCTS) break;
      }
      return selected;
    }

    const fallback =
      currentCategory === 'All Products'
        ? products.filter(p => p.isActive)
        : products.filter(p => p.isActive && p.category === currentCategory);

    return fallback.slice(0, MAX_DISPLAY_PRODUCTS);
  }, [products, displayMap, currentCategory]);

  const gridCols =
    visible.length === 1
      ? 'mx-auto max-w-[340px] grid-cols-1'
      : visible.length === 2
      ? 'mx-auto max-w-[700px] sm:grid-cols-2'
      : 'mx-auto max-w-[1060px] sm:grid-cols-2 lg:grid-cols-3';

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
              Export-grade Indian coffee, green cardamom, and custom spices prepared to international buyer specifications.
            </p>
            <div
              role="tablist"
              aria-label="Filter core collection"
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            >
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={currentCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-10 rounded-full border px-5 py-2 text-[13px] font-medium transition-all duration-200 ${
                    currentCategory === category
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

        {currentCategory === 'Custom Spices' && visible.length === 0 ? (
          <Reveal variant="up" delay={80}>
            <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-[#173D32]/15 bg-white p-8 text-center shadow-[0_10px_28px_-14px_rgba(23,61,50,0.14)]">
              <Eyebrow center>Tailored Sourcing</Eyebrow>
              <h3 className="font-serif text-3xl text-[#173D32]">
                Custom Spices Sourced to Your Brief
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#5C4940]">
                Need specific Indian spices such as black pepper, turmeric, cloves, nutmeg, or dry ginger? Share your required grade, quantity, and packaging specifications with our export desk.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Button to="/quote?product=Custom%20Spices">Request Custom Spices Quote</Button>
                <Button to="/sourcing" outline>
                  View Sourcing Process
                </Button>
              </div>
            </div>
          </Reveal>
        ) : visible.length === 0 ? (
          <Reveal variant="up" delay={80}>
            <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-[#173D32]/15 bg-white p-8 text-center shadow-[0_10px_28px_-14px_rgba(23,61,50,0.14)]">
              <h3 className="font-serif text-2xl text-[#173D32]">
                {currentCategory} Catalogue Coming Soon
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-7 text-[#5C4940]">
                We source export-grade {currentCategory.toLowerCase()} to buyer specifications. Request a tailored export quote from our desk.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Button to={`/quote?product=${encodeURIComponent(currentCategory)}`}>
                  Request {currentCategory} Quote
                </Button>
                <Button to="/products" outline>
                  View Full Catalogue
                </Button>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className={`mt-12 grid gap-6 ${gridCols}`}>
            {visible.map((p, i) => (
              <Reveal key={p.id} variant="up" delay={i * 80} className="flex">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal variant="up" delay={160}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button to="/products" outline>
              Explore All Products
            </Button>
            <a
              href={catalogueUrl}
              download="Cholan-Impex-Product-Catalogue.pdf"
              className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-[#C6A15B] px-7 py-3 text-sm font-semibold whitespace-nowrap text-[#173D32] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d6b472] hover:shadow-md"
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

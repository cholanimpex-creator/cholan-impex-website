import { Arrow } from '@/components/Arrow';
import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { Photo } from '@/components/Photo';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import type { Product } from '@/data/products';
import { useProducts } from '@/lib/productsStore';
import { companyInfo } from '@/data/site';

export function ProductDetailSection({ product: p }: { product: Product }) {
  const { products } = useProducts();
  const rows: [string, string][] = [
    ['Country & Region of Origin', `${p.origin}, ${p.region}`],
    ['Product Grades', p.grades],
    ['Processing Methods', p.processingMethods],
    ['Moisture Content', p.moistureContent],
    ...(p.availableSizes ? [['Available Sizes', p.availableSizes] as [string, string]] : []),
    ['Product Specifications', p.specifications],
    ['Packaging Options', p.packaging],
    ['Minimum Order Quantity (MOQ)', p.moq],
    ['Inspection & Quality', 'Pre shipment sample approval, moisture & grade verification; third-party inspection on request'],
    ['Shipping & Incoterms', 'Sea & Air Freight · FOB · CIF · CFR · EXW'],
  ];

  return (
    <>
      <section className="section-shell pt-28 lg:pt-32">
        <Link
          to="/products"
          className="mb-10 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#173D32]/20 bg-white/85 px-4 py-2 text-sm font-medium text-[#173D32] transition-all duration-200 hover:border-[#173D32] hover:bg-white"
        >
          <span aria-hidden="true">←</span> Back to Our Products
        </Link>
        <div className="grid items-start gap-12 md:grid-cols-2 lg:gap-16">
          <Reveal variant="scale">
            <div className="overflow-hidden rounded-3xl border border-[#173D32]/15 bg-[#EAE2D3] shadow-[0_18px_36px_-14px_rgba(23,61,50,0.16)]">
              <Photo src={p.image} alt={p.alt} className="aspect-square w-full transition-transform duration-700 hover:scale-[1.03]" />
            </div>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <Eyebrow>
              {p.category} · {p.origin}
            </Eyebrow>
            <h1 className="text-[clamp(36px,4vw,52px)] leading-[1.12] tracking-[-0.025em] text-[#173D32]">{p.name}</h1>
            <p className="my-6 text-[15px] leading-7 text-[#38271F]">{p.description}</p>
            <dl>
              {rows.map(([label, value]) => (
                <div className="grid grid-cols-1 gap-1.5 border-t border-[#173D32]/15 py-3.5 text-sm sm:grid-cols-[190px_1fr] sm:gap-4" key={label}>
                  <dt className="font-semibold text-[#173D32]">{label}</dt>
                  <dd className="leading-6 text-[#5C4940]">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-7 mt-4 text-xs leading-5 text-[#5C4940]">
              Final specifications, crop lot availability, and custom packaging are confirmed in your formal quotation based on our sourcing and supply capabilities.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button to={`/quote?product=${p.id}`}>Request a Product Quote</Button>
              <a
                href={companyInfo.catalogueUrl}
                download="Cholan-Impex-Product-Catalogue.pdf"
                className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-[#173D32]/30 bg-white/85 px-7 py-3 text-sm font-semibold whitespace-nowrap text-[#173D32] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#173D32]"
              >
                <span>Download Catalogue</span>
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-shell border-t border-[#173D32]/15">
        <Reveal variant="up">
          <Eyebrow>Explore the collection</Eyebrow>
          <h2 className="mb-10 text-[#173D32]">
            Other Export <em>Products</em>
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {products
            .filter(x => x.id !== p.id)
            .map((x, i) => (
              <Reveal key={x.id} variant="up" delay={i * 80} className="flex">
                <ProductCard product={x} />
              </Reveal>
            ))}
        </div>
      </section>
    </>
  );
}

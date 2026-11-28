import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { Photo } from '@/components/Photo';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { products, type Product } from '@/data/products';

export function ProductDetailSection({ product: p }: { product: Product }) {
  return (
    <>
      <section className="section-shell pt-28 lg:pt-32">
        <Link
          to="/products"
          className="mb-10 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#105762]/20 bg-white/80 px-4 py-2 text-sm font-medium text-[#105762] transition-all duration-200 hover:border-[#105762] hover:bg-white"
        >
          <span aria-hidden="true">←</span> Back to the collection
        </Link>
        <div className="grid items-start gap-12 md:grid-cols-2 lg:gap-16">
          <Reveal variant="scale">
            <div className="overflow-hidden rounded-3xl border border-[#105762]/12 bg-[#eeeee5] shadow-[0_18px_36px_-14px_rgba(16,87,98,0.16)]">
              <Photo src={p.image} alt={p.name} className="aspect-square w-full transition-transform duration-700 hover:scale-[1.03]" />
            </div>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <Eyebrow>
              {p.category} / {p.origin}
            </Eyebrow>
            <h1 className="text-[clamp(36px,4vw,52px)] leading-[1.12] tracking-[-0.025em] text-[#105762]">{p.name}</h1>
            <p className="my-6 text-[15px] leading-7 text-[#56615c]">{p.description}</p>
            <dl>
              {[
                ['Origin', p.origin],
                ['Grades / varieties', p.grades],
                ['Packaging', p.packaging],
                ['Inspection', 'Grade verification, sample approval; third-party inspection on request'],
                [
                  'Specifications',
                  p.category === 'Coffee'
                    ? 'Green coffee; curing, grading and optical sorting. Moisture and preparation agreed with buyer.'
                    : 'Size, moisture, colour and other requirements confirmed with samples and quotation.',
                ],
                ['Shipping', 'Sea / air · FOB / CIF / CFR / EXW'],
                ['Order quantity', 'Discuss your quantity and destination for a tailored quotation'],
              ].map(([label, value]) => (
                <div className="grid grid-cols-[120px_1fr] gap-4 border-t border-[#105762]/15 py-4 text-sm" key={label}>
                  <dt className="font-medium text-[#105762]">{label}</dt>
                  <dd className="leading-6 text-[#56615c]">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-6 mt-3 text-sm text-[#56615c]">
              Availability and final specifications are confirmed at quotation. Custom packaging on request.
            </p>
            <Button to={`/contact?product=${p.id}`}>Request a Product Quote</Button>
          </Reveal>
        </div>
      </section>
      <section className="section-shell border-t border-[#105762]/15">
        <Reveal variant="up">
          <Eyebrow>Explore the collection</Eyebrow>
          <h2 className="mb-10 text-[#105762]">
            Exceptional <em>company.</em>
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-3">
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

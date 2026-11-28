import { Eyebrow } from '@/components/Eyebrow';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { heroBackground, plantation, strengths } from '@/data/site';

export function TrustSection() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-20 lg:px-14">
      <Reveal variant="up">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Why Cholan Impex</Eyebrow>
            <h2 className="text-[#105762]">
              Trade Built <em>on Trust</em>
            </h2>
          </div>
          <p className="text-[15px] leading-7 text-[#56615c] lg:whitespace-nowrap">
            Not just products. A considered approach to every partnership.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <Reveal variant="up" delay={40} className="flex md:col-span-2 lg:col-span-5 lg:row-span-2">
          <article className="group relative flex min-h-[340px] w-full flex-col justify-end overflow-hidden rounded-3xl bg-[#105762] p-7 text-white lg:min-h-[440px]">
            <Photo
              src={plantation}
              alt="South Indian coffee farms and direct origin sourcing"
              className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#072c28]/90 via-[#072c28]/40 to-transparent" />
            <div className="relative z-10">
              <span className="inline-flex rounded-full bg-[#b9652c] px-3 py-1 text-[11px] font-semibold tracking-wider text-white">01</span>
              <h3 className="mt-4 font-serif text-3xl leading-tight text-white">{strengths[0]}</h3>
              <p className="mt-2.5 max-w-sm text-sm leading-6 text-[#e2e8df]">
                Working closely with trusted growers and processors across Karnataka and South India for consistent origin quality.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal variant="up" delay={100} className="flex lg:col-span-4">
          <article className="flex w-full flex-col justify-between rounded-3xl bg-[#105762] p-6 text-white transition-transform duration-300 hover:-translate-y-0.5">
            <div>
              <span className="text-[11px] font-semibold tracking-widest text-[#e8c39d]">02</span>
              <h3 className="mt-2 font-serif text-2xl leading-snug">{strengths[1]}</h3>
            </div>
            <p className="mt-5 text-sm leading-6 text-[#e2e8df]">
              Sample approval, moisture checks, and grade verification aligned to buyer specifications before shipment.
            </p>
          </article>
        </Reveal>

        <Reveal variant="up" delay={160} className="flex lg:col-span-3">
          <article className="flex w-full flex-col justify-between rounded-3xl bg-[#e6ecea] p-6 transition-transform duration-300 hover:-translate-y-0.5">
            <span className="text-[11px] font-semibold tracking-widest text-[#b9652c]">03</span>
            <div className="mt-5">
              <h3 className="font-serif text-2xl leading-snug text-[#105762]">{strengths[2]}</h3>
              <p className="mt-2 text-sm leading-6 text-[#56615c]">Core coffee and spices plus tailored sourcing across India.</p>
            </div>
          </article>
        </Reveal>

        <Reveal variant="up" delay={200} className="flex lg:col-span-3">
          <article className="flex w-full flex-col justify-between rounded-3xl border border-[#105762]/12 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(16,87,98,0.18)]">
            <span className="text-[11px] font-semibold tracking-widest text-[#b9652c]">04</span>
            <div className="mt-5">
              <h3 className="font-serif text-2xl leading-snug text-[#105762]">{strengths[3]}</h3>
              <p className="mt-2 text-sm leading-6 text-[#56615c]">Clear pricing, timelines, and updates at every stage.</p>
            </div>
          </article>
        </Reveal>

        <Reveal variant="up" delay={260} className="flex lg:col-span-4">
          <article className="flex w-full flex-col justify-between rounded-3xl border border-[#105762]/10 bg-[#eeeee5] p-6 transition-transform duration-300 hover:-translate-y-0.5">
            <div>
              <span className="text-[11px] font-semibold tracking-widest text-[#b9652c]">05</span>
              <h3 className="mt-2 font-serif text-2xl leading-snug text-[#105762]">{strengths[4]}</h3>
              <p className="mt-2.5 text-sm leading-6 text-[#56615c]">
                Complete paperwork tailored to product and destination customs requirements.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Commercial Invoice', 'Origin Certificate', 'Phytosanitary'].map(doc => (
                <span key={doc} className="rounded-full border border-[#105762]/20 bg-white/85 px-3 py-1 text-[11px] font-medium text-[#105762]">
                  {doc}
                </span>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal variant="up" delay={140} className="flex md:col-span-2 lg:col-span-12">
          <article className="relative flex w-full flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-[#105762]/12 bg-[#e6ecea] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="relative z-10 max-w-xl">
              <span className="inline-flex rounded-full bg-[#105762] px-3 py-1 text-[11px] font-semibold tracking-wider text-white">06</span>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-[#105762] sm:text-3xl">{strengths[5]}</h3>
              <p className="mt-2 text-sm leading-6 text-[#56615c]">
                Coordinated sea and air freight for full-container loads and consolidated shipments under agreed Incoterms.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['FOB', 'CIF', 'CFR', 'EXW', 'Sea & Air Freight'].map(term => (
                  <span key={term} className="rounded-full border border-[#105762]/20 bg-white/85 px-3 py-1 text-[11px] font-medium text-[#105762]">
                    {term}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative -mt-6 h-48 w-full shrink-0 sm:-mt-8 sm:h-56 sm:w-80 lg:w-[420px]">
              <img
                src={heroBackground}
                alt="Suspended shipping container for international freight"
                decoding="async"
                className="h-full w-full object-contain object-top-right transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

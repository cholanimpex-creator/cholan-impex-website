import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { logistics, logisticsImages } from '@/data/site';

export function QualitySection() {
  return (
    <section className="bg-[#105762] py-20 text-white">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-14">
        <Reveal variant="up">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-7">
            <div>
              <Eyebrow light>Quality & export logistics</Eyebrow>
              <h2 className="text-white [&_em]:text-[#e8c39d]">
                From Source <em>to Shipment</em>
              </h2>
            </div>
            <Link
              to="/quality"
              className="group inline-flex min-h-11 items-center gap-4 border-b border-white/50 text-sm text-[#e2e8df] transition-colors hover:border-[#e8c39d] hover:text-[#e8c39d]"
            >
              <span>Our approach to every order</span>
              <Arrow />
            </Link>
          </div>
        </Reveal>

        <Reveal variant="up" delay={120}>
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-[#faf8f2] text-[#105762] shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {logistics.map(([num, title, ...items], i) => {
            const [imgSrc, imgAlt] = logisticsImages[i];
            return (
              <article
                key={num}
                className="group flex flex-col border-b border-[#105762]/15 last:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
              >
                <div className="relative aspect-[1.08] w-full overflow-hidden bg-[#dbe0d2]">
                  <Photo
                    src={imgSrc}
                    alt={imgAlt}
                    className="h-full w-full sepia-[0.08] saturate-[0.86] contrast-[1.04] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#105762]/15 mix-blend-multiply" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b414a]/30 via-transparent to-[#faf8f2]/15" />
                </div>

                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#956039]">Stage {num}</span>
                    <h3 className="mt-2 min-h-[2.4em] font-serif text-[24px] leading-[1.2] text-[#105762]">{title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] leading-6 text-[#56615c]">
                    {items.map(t => (
                      <li key={t} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9652c]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

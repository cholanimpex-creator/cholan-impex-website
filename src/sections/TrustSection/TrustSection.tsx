import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { whyChooseUs, type WhyChooseItem } from '@/data/site';

function PillarIcon({ id }: { id: WhyChooseItem['id'] }) {
  const cls = 'h-6 w-6 text-[#C6A15B]';
  if (id === 'sourcing') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
        <path d="M12 21c-4.5-3-7-6.8-7-10.5A7 7 0 0 1 19 10.5C19 14.2 16.5 18 12 21Z" />
        <path d="M12 14V7" />
        <path d="M9.5 9.5 12 7l2.5 2.5" />
      </svg>
    );
  }
  if (id === 'quality') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
        <path d="M12 3 4 6.5v5.5c0 4.8 3.4 8.6 8 10 4.6-1.4 8-5.2 8-10V6.5L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (id === 'global') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14.5 14.5 0 0 1 0 18 14.5 14.5 0 0 1 0-18Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3Z" />
      <path d="M8 11c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Z" />
      <path d="M3 19c0-2.76 2.24-5 5-5h8c2.76 0 5 2.24 5 5" />
    </svg>
  );
}

export function TrustSection() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-20 lg:px-14">
      <Reveal variant="up">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Why Choose Cholan Impex?</Eyebrow>
            <h2 className="text-[#173D32]">
              Trade Built <em>on Trust</em>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-7 text-[#5C4940]">
            Structured B2B export execution designed for European and international importers who value consistency, transparency, and origin integrity.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item, idx) => (
          <Reveal key={item.id} variant="up" delay={idx * 70} className="flex">
            <article className="group flex w-full flex-col justify-between rounded-3xl border border-[#173D32]/12 bg-white p-7 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/55 hover:shadow-[0_18px_36px_-14px_rgba(23,61,50,0.18)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173D32] transition-transform duration-300 group-hover:scale-105">
                    <PillarIcon id={item.id} />
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#A88442]">0{idx + 1}</span>
                </div>
                <h3 className="mt-6 font-serif text-2xl leading-snug text-[#173D32]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5C4940]">{item.description}</p>
              </div>
              <div className="mt-6 h-0.5 w-10 bg-[#C6A15B]/50 transition-all duration-300 group-hover:w-16 group-hover:bg-[#C6A15B]" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { PillButton } from '@/components/PillButton';
import { Reveal } from '@/components/Reveal';
import { steps } from '@/data/site';

export function SourcingSection() {
  return (
    <section className="bg-[#eeeee5] py-20">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-14">
        <Reveal variant="up" className="lg:sticky lg:top-28">
          <Eyebrow>Made possible, Sourced in India</Eyebrow>
          <h2 className="text-[#105762]">
            Beyond Coffee,
            <br />
            <em>Beyond Spices</em>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#56615c]">
            Looking for something specific from India? We source products to match your requirements — from supplier identification to export-ready delivery.
          </p>
          <Link
            to="/sourcing"
            className="group mt-7 inline-flex min-h-11 items-center gap-4 border-b border-[#105762]/40 text-sm font-medium text-[#105762] transition-colors hover:border-[#b9652c] hover:text-[#b9652c]"
          >
            <span>Discover our sourcing capabilities</span>
            <Arrow />
          </Link>
        </Reveal>
        <div>
          <div className="space-y-4">
            {steps.map(([title, desc], i) => (
              <Reveal key={title} variant="up" delay={i * 75}>
                <div className="flex items-start gap-5 rounded-2xl border border-[#105762]/12 bg-white p-5 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(16,87,98,0.2)] sm:items-center sm:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#105762]/12 bg-[#faf8f2] font-serif text-2xl italic text-[#b9652c]">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-[21px] leading-snug text-[#105762]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#56615c]">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="up" delay={240}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <PillButton to="/contact">Discuss Your Sourcing Needs</PillButton>
              <p className="text-xs font-medium text-[#56615c]">Custom sourcing across India · Import solutions into India</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

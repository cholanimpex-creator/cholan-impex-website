import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { PillButton } from '@/components/PillButton';
import { Reveal } from '@/components/Reveal';
import { sourcingProcess } from '@/data/site';

export function SourcingSection() {
  return (
    <section className="bg-[#EAE2D3] py-20">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-14">
        <Reveal variant="up" className="lg:sticky lg:top-28">
          <Eyebrow>Sourcing &amp; Export Process</Eyebrow>
          <h2 className="text-[#173D32]">
            From Indian Origins
            <br />
            <em>to Global Ports</em>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#38271F]">
            Our structured six stage export workflow ensures every consignment, from estate sourcing and quality inspection to customs documentation and international delivery, meets your import schedule.
          </p>
          <Link
            to="/sourcing"
            className="group mt-7 inline-flex min-h-11 items-center gap-4 border-b border-[#173D32]/40 text-sm font-medium text-[#173D32] transition-colors hover:border-[#A88442] hover:text-[#A88442]"
          >
            <span>Explore Sourcing &amp; Export Details</span>
            <Arrow />
          </Link>
        </Reveal>
        <div>
          <div className="space-y-4">
            {sourcingProcess.map((item, i) => (
              <Reveal key={item.step} variant="up" delay={i * 70}>
                <div className="flex items-start gap-5 rounded-2xl border border-[#173D32]/12 bg-white p-5 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B]/50 hover:shadow-[0_16px_34px_-14px_rgba(23,61,50,0.2)] sm:items-center sm:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B]/40 bg-[#F5F0E6] font-serif text-2xl italic text-[#173D32]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-[21px] leading-snug text-[#173D32]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#5C4940]">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="up" delay={240}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <PillButton to="/quote">Request a Quotation</PillButton>
              <p className="text-xs font-medium text-[#5C4940]">FCL &amp; LCL Sea Freight · Air Freight · FOB / CIF / CFR / EXW</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

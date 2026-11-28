import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { companyInfo } from '@/data/site';

export function OfficeSection() {
  return (
    <section className="bg-[#eeeee5]">
      <div className="section-shell grid items-center gap-10 md:grid-cols-2">
        <Reveal variant="up">
          <Eyebrow>Our office</Eyebrow>
          <h2>
            Chennai, India
            <br />
            <em>Globally minded</em>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#56615c]">{companyInfo.addressLine}</p>
          <p className="mt-5 font-medium text-[#105762]">
            {companyInfo.founder}
            <br />
            <span className="text-sm font-normal text-[#56615c]">{companyInfo.founderRole}</span>
          </p>
        </Reveal>
        <Reveal variant="scale" delay={140}>
          <div className="rounded-3xl border border-[#105762]/15 bg-[#faf8f2] p-2.5 shadow-[0_18px_36px_-14px_rgba(16,87,98,0.16)]">
            <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-[#e6ecea] sm:h-96">
              <iframe
                title="Cholan Impex Chennai Office Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=80.2835%2C13.0885%2C80.2975%2C13.0980&layer=mapnik&marker=13.0932%2C80.2905"
                loading="lazy"
                className="h-full w-full border-0 saturate-[0.58] sepia-[0.14] contrast-[0.96]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#105762]/12"
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#105762]/12 bg-[#faf8f2]/95 px-4 py-2 shadow-sm backdrop-blur-xs">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#b9652c]" />
                  <span className="text-xs font-medium text-[#105762]">George Town · Chennai 600001</span>
                </div>
                <a
                  href={companyInfo.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto group inline-flex items-center gap-2 rounded-full bg-[#105762] px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#b9652c]"
                >
                  <span>Open in Google Maps</span>
                  <Arrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

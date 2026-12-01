import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { companyInfo } from '@/data/site';

export function OfficeSection() {
  return (
    <section className="bg-[#EAE2D3]">
      <div className="section-shell grid items-center gap-10 md:grid-cols-2">
        <Reveal variant="up">
          <Eyebrow>Chennai Export Office</Eyebrow>
          <h2 className="text-[#173D32]">
            Chennai, India
            <br />
            <em>Globally Connected</em>
          </h2>
          <p className="mt-4 text-sm font-semibold text-[#173D32]">{companyInfo.name}</p>
          <p className="mt-2 max-w-md text-[15px] leading-7 text-[#38271F]">{companyInfo.addressLine}</p>
          <div className="mt-5 space-y-1.5 text-sm text-[#38271F]">
            <p>
              Export Desk:{' '}
              <a href={`mailto:${companyInfo.email}`} className="font-medium text-[#173D32] underline underline-offset-4 hover:text-[#A88442]">
                {companyInfo.email}
              </a>
            </p>
            <p>
              General Enquiries:{' '}
              <a href={`mailto:${companyInfo.infoEmail}`} className="font-medium text-[#173D32] underline underline-offset-4 hover:text-[#A88442]">
                {companyInfo.infoEmail}
              </a>
            </p>
            <p>
              Phone / WhatsApp:{' '}
              <a href={companyInfo.phoneHref} className="font-medium text-[#173D32] hover:text-[#A88442]">
                {companyInfo.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <p className="font-medium text-[#173D32]">
              {companyInfo.founder}
              <br />
              <span className="text-sm font-normal text-[#5C4940]">{companyInfo.founderRole}</span>
            </p>
            <p className="font-medium text-[#173D32]">
              {companyInfo.coFounder}
              <br />
              <span className="text-sm font-normal text-[#5C4940]">{companyInfo.coFounderRole}</span>
            </p>
          </div>
        </Reveal>
        <Reveal variant="scale" delay={140}>
          <div className="rounded-3xl border border-[#173D32]/15 bg-[#F5F0E6] p-2.5 shadow-[0_18px_36px_-14px_rgba(23,61,50,0.16)]">
            <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-[#EAE2D3] sm:h-96">
              <iframe
                title="Cholan Impex Chennai Office Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=80.2835%2C13.0885%2C80.2975%2C13.0980&layer=mapnik&marker=13.0932%2C80.2905"
                loading="lazy"
                className="h-full w-full border-0 saturate-[0.58] sepia-[0.14] contrast-[0.96]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#173D32]/12"
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#173D32]/15 bg-[#F5F0E6]/95 px-4 py-2 shadow-sm backdrop-blur-xs">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C6A15B]" />
                  <span className="text-xs font-medium text-[#173D32]">George Town · Chennai 600001</span>
                </div>
                <a
                  href={companyInfo.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto group inline-flex items-center gap-2 rounded-full bg-[#173D32] px-4 py-2 text-xs font-medium text-[#F5F0E6] shadow-sm transition-colors hover:bg-[#C6A15B] hover:text-[#173D32]"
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

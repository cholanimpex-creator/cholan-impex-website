import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { certifications } from '@/data/site';

export function CertificationsSection() {
  return (
    <section className="bg-[#F5F0E6] py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-14">
        <Reveal variant="up">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Quality &amp; Certifications</Eyebrow>
              <h2 className="text-[#173D32]">
                Registrations &amp; <em>Compliance</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#5C4940]">
              We maintain strict transparency regarding statutory Indian export registrations. Official registration numbers and certificates will be published here immediately upon issuance.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((cert, i) => {
            const isObtained = cert.status === 'Obtained' && Boolean(cert.registrationNumber);
            return (
              <Reveal key={cert.id} variant="up" delay={i * 80} className="flex">
                <article className="flex w-full flex-col justify-between rounded-2xl border border-[#173D32]/15 bg-white p-7 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.12)]">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-serif text-2xl text-[#173D32]">{cert.name}</span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.06em] ${
                          isObtained
                            ? 'bg-[#173D32] text-[#F5F0E6]'
                            : 'border border-[#C6A15B]/60 bg-[#F5F0E6] text-[#38271F]'
                        }`}
                      >
                        {cert.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#A88442]">{cert.fullName}</p>
                    <p className="mt-4 text-sm leading-6 text-[#5C4940]">{cert.purpose}</p>
                  </div>
                  <div className="mt-6 border-t border-[#173D32]/12 pt-4 text-xs text-[#38271F]">
                    <p className="font-medium text-[#173D32]">{cert.issuingAuthority}</p>
                    {isObtained ? (
                      <p className="mt-1 font-mono text-[12px] text-[#38271F]">Reg. No: {cert.registrationNumber}</p>
                    ) : (
                      <p className="mt-1 text-[#5C4940]">Certificate details will be updated here once obtained.</p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

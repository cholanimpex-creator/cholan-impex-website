import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { companyInfo } from '@/data/site';

const leaders = [
  {
    initials: 'SM',
    name: companyInfo.founder,
    role: companyInfo.founderRole,
    bio: `Leading ${companyInfo.shortName} with a focus on quality-first sourcing, transparent communication, and long term international buyer relationships.`,
  },
  {
    initials: 'SN',
    name: companyInfo.coFounder,
    role: companyInfo.coFounderRole,
    bio: 'Driving global trade partnerships, export operations, and structured supply coordination from South Indian origins to international ports.',
  },
];

export function LeadershipSection() {
  return (
    <section className="section-shell">
      <Reveal variant="up">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Our leadership</Eyebrow>
            <h2 className="text-[#173D32]">
              Leadership Built on <em>Integrity</em>
            </h2>
          </div>
          <Button to="/quote">Request a Quotation</Button>
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {leaders.map((leader, i) => (
          <Reveal key={leader.name} variant="up" delay={i * 100} className="flex">
            <article className="flex w-full flex-col gap-6 rounded-3xl border border-[#173D32]/12 bg-white p-8 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.12)] sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#C6A15B]/35 bg-[#173D32] font-serif text-4xl italic text-[#C6A15B]">
                {leader.initials}
              </div>
              <div>
                <h3 className="font-serif text-3xl text-[#173D32]">{leader.name}</h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A88442]">{leader.role}</p>
                <p className="mt-3 text-sm leading-6 text-[#5C4940]">{leader.bio}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

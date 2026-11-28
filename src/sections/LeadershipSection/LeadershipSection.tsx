import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { companyInfo } from '@/data/site';

export function LeadershipSection() {
  return (
    <section className="section-shell grid items-center gap-12 md:grid-cols-[0.7fr_1.3fr]">
      <Reveal variant="scale">
        <div className="flex aspect-square items-center justify-center rounded-3xl bg-[#105762] font-serif text-8xl italic text-[#faf8f2] shadow-[0_18px_36px_-14px_rgba(16,87,98,0.24)]">
          SM
        </div>
      </Reveal>
      <Reveal variant="up" delay={120} className="self-center">
        <Eyebrow>Our leadership</Eyebrow>
        <h2 className="text-[#105762]">{companyInfo.founder}</h2>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#956039]">{companyInfo.founderRole}</p>
        <p className="my-7 max-w-xl text-[15px] leading-7 text-[#56615c]">
          Leading {companyInfo.shortName} with a focus on quality-first sourcing, transparent communication and long-term buyer relationships. Our approach starts with understanding your requirements and building the right sourcing solution.
        </p>
        <Button to="/contact">Connect with us</Button>
      </Reveal>
    </section>
  );
}

import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function SourcingBriefSection() {
  return (
    <section className="section-shell grid gap-12 md:grid-cols-2">
      <Reveal variant="up">
        <Eyebrow>Built around your brief</Eyebrow>
        <h2>
          One point of contact.
          <br />
          <em>Possibilities across India.</em>
        </h2>
      </Reveal>
      <Reveal variant="up" delay={120} className="space-y-5 text-[15px] leading-7 text-[#56615c]">
        <p>
          From a defined product specification to an early sourcing idea, we work with your grade, quantity, budget and delivery requirements.
        </p>
        <p>
          Our support covers supplier identification, sample coordination, quality checks, packaging, applicable documentation and shipment coordination. We also discuss import assistance into India.
        </p>
        <div className="pt-2">
          <Button to="/contact">Discuss your sourcing needs</Button>
        </div>
      </Reveal>
    </section>
  );
}

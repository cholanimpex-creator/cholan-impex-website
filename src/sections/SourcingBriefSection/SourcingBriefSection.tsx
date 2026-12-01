import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function SourcingBriefSection() {
  return (
    <section className="section-shell grid gap-12 md:grid-cols-2">
      <Reveal variant="up">
        <Eyebrow>Built around your brief</Eyebrow>
        <h2 className="text-[#173D32]">
          One point of contact.
          <br />
          <em>Origin to Destination.</em>
        </h2>
      </Reveal>
      <Reveal variant="up" delay={120} className="space-y-5 text-[15px] leading-7 text-[#38271F]">
        <p>
          From a defined product specification to a tailored multi-product container, we work directly with your required grade, moisture threshold, quantity, and delivery schedule.
        </p>
        <p>
          Our export process spans supplier identification, Pre shipment sample coordination, quality inspection, export grade packaging, customs documentation, and international freight under FOB, CIF, CFR, or EXW terms.
        </p>
        <div className="pt-2">
          <Button to="/quote">Request a Quotation</Button>
        </div>
      </Reveal>
    </section>
  );
}

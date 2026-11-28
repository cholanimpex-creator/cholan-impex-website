import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function QualityStandardsSection() {
  return (
    <section className="section-shell grid gap-10 md:grid-cols-2">
      <Reveal variant="up">
        <Eyebrow>Quality standards</Eyebrow>
        <h2>
          Your requirements.
          <br />
          <em>Our reference point.</em>
        </h2>
      </Reveal>
      <Reveal variant="up" delay={120} className="space-y-5 text-[15px] leading-7 text-[#56615c]">
        <p>
          Product specifications and samples are agreed with buyers before order confirmation. Inspection scope, packaging, shipping terms and required documents are coordinated for each shipment.
        </p>
        <p>
          We support sea and air freight, full-container loads and part-container consolidation. Third-party inspection and protective packing can be arranged on request.
        </p>
        <p>
          Incoterms: FOB, CIF, CFR and EXW, as agreed in your quotation. Documentation depends on the product and destination requirements.
        </p>
      </Reveal>
    </section>
  );
}

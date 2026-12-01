import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function QualityStandardsSection() {
  return (
    <section className="section-shell grid gap-10 border-t border-[#173D32]/12 md:grid-cols-2">
      <Reveal variant="up">
        <Eyebrow>Quality standards</Eyebrow>
        <h2 className="text-[#173D32]">
          Your requirements.
          <br />
          <em>Our reference point.</em>
        </h2>
      </Reveal>
      <Reveal variant="up" delay={120} className="space-y-5 text-[15px] leading-7 text-[#38271F]">
        <p>
          Product specifications, moisture thresholds, and Pre shipment samples are agreed with buyers prior to order confirmation. Inspection scope, protective packaging, shipping terms, and required export documents are coordinated for every consignment.
        </p>
        <p>
          We support both sea and air freight, Full container loads (FCL) and Part container consolidation (LCL). Third-party Pre shipment inspection and hermetic inner lining can be arranged on request.
        </p>
        <p>
          Incoterms supported: <strong className="font-semibold text-[#173D32]">FOB, CIF, CFR, and EXW</strong>, as agreed in your formal quotation.
        </p>
      </Reveal>
    </section>
  );
}

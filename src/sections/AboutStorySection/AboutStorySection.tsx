import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { companyInfo } from '@/data/site';

export function AboutStorySection() {
  return (
    <section className="section-shell grid gap-12 md:grid-cols-2">
      <Reveal variant="up">
        <Eyebrow>About Cholan Impex</Eyebrow>
        <h2 className="text-[#173D32]">
          Inspired by the Chola Legacy,
          <br />
          <em>Built for Global Trade</em>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-7 text-[#5C4940]">
          A dedicated Indian B2B agricultural export partner connecting South India’s premier growing regions with European and international buyers.
        </p>
      </Reveal>
      <Reveal variant="up" delay={120} className="space-y-5 text-[15px] leading-7 text-[#38271F]">
        <p>
          <strong className="font-semibold text-[#173D32]">Introduction to Cholan Impex:</strong> Headquartered in Chennai, {companyInfo.name} is an international B2B export house specialising in Indian Arabica and Robusta green coffee beans, green cardamom, and South Indian spices.
        </p>
        <p>
          <strong className="font-semibold text-[#173D32]">The Chola Inspiration:</strong> Over a millennium ago, the Chola dynasty established disciplined maritime trade corridors linking South India to global ports. Their legacy of enterprise, reliability, and cross border commerce inspires how we serve modern importers today.
        </p>
        <p>
          <strong className="font-semibold text-[#173D32]">Quality, Transparency &amp; International Objectives:</strong> We are committed to clear grade specifications, Pre shipment sample verification, and honest commercial terms, supporting European and international trade buyers with dependable supply chains and long term business partnerships.
        </p>
      </Reveal>
    </section>
  );
}

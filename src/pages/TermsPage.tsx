import { PageIntro } from '@/components/PageIntro';
import { companyInfo } from '@/data/site';

export function TermsPage() {
  return (
    <>
      <PageIntro
        label="Legal & Trade Terms"
        title={
          <>
            Terms &amp; <em>Conditions</em>
          </>
        }
        text="General terms governing website usage, product specifications, and international B2B trade enquiries."
      />
      <section className="section-shell max-w-4xl space-y-6 text-[15px] leading-7 text-[#38271F]">
        <h2 className="text-2xl text-[#173D32]">1. Indicative Product Specifications</h2>
        <p>
          Product grades, moisture ranges, packaging options, and minimum order quantities (MOQ) published on this website are indicative of our sourcing capabilities. Final commercial terms, crop lot availability, and exact specifications are confirmed in a formal Proforma Invoice or Sales Contract.
        </p>
        <h2 className="text-2xl text-[#173D32]">2. Incoterms &amp; Logistics</h2>
        <p>
          International shipments are executed under mutually agreed Incoterms (FOB, CIF, CFR, or EXW) and subject to destination import regulations and phytosanitary requirements.
        </p>
        <h2 className="text-2xl text-[#173D32]">3. Intellectual Property</h2>
        <p>
          All branding, product descriptions, catalogue materials, and imagery on this website belong to {companyInfo.name}.
        </p>
        <h2 className="text-2xl text-[#173D32]">4. Jurisdiction</h2>
        <p>
          These terms are governed by the laws of India, with jurisdiction in Chennai, Tamil Nadu.
        </p>
      </section>
    </>
  );
}

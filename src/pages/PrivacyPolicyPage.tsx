import { PageIntro } from '@/components/PageIntro';
import { companyInfo } from '@/data/site';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro
        label="Legal & Compliance"
        title={
          <>
            Privacy <em>Policy</em>
          </>
        }
        text="How Cholan Impex Private Limited handles B2B buyer enquiry information and website analytics."
      />
      <section className="section-shell max-w-4xl space-y-6 text-[15px] leading-7 text-[#38271F]">
        <h2 className="text-2xl text-[#173D32]">1. Business Enquiry Information</h2>
        <p>
          When you submit a Request for Quotation (RFQ) or contact {companyInfo.name}, we collect only the business details you provide (name, company name, business email, phone number, destination country, and product specifications) solely to respond to your trade enquiry and prepare export quotations.
        </p>
        <h2 className="text-2xl text-[#173D32]">2. Data Confidentiality &amp; Security</h2>
        <p>
          We do not sell, rent, or distribute buyer contact details to third parties. Information is used strictly for B2B export communication, sampling, and logistics coordination.
        </p>
        <h2 className="text-2xl text-[#173D32]">3. Analytics &amp; Privacy Controls</h2>
        <p>
          Optional Google Analytics is disabled by default and only activated if you explicitly click “Accept Analytics” in our privacy banner. You may clear your browser storage at any time to reset this preference.
        </p>
        <h2 className="text-2xl text-[#173D32]">4. Contact</h2>
        <p>
          For any privacy or data deletion requests, please email{' '}
          <a href={`mailto:${companyInfo.email}`} className="font-medium text-[#173D32] underline">
            {companyInfo.email}
          </a>
          .
        </p>
      </section>
    </>
  );
}

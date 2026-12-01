import { PageIntro } from '@/components/PageIntro';
import { plantation } from '@/data/site';
import { CertificationsSection } from '@/sections/CertificationsSection/CertificationsSection';
import { QualitySection } from '@/sections/QualitySection/QualitySection';
import { QualityStandardsSection } from '@/sections/QualityStandardsSection/QualityStandardsSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function QualityLogisticsPage() {
  return (
    <>
      <PageIntro
        label="Quality & Certifications"
        title={
          <>
            Verified Quality,
            <br />
            <em>Transparent Compliance</em>
          </>
        }
        text="Pre shipment sample verification, export standard packaging, complete customs documentation, and transparent Indian statutory registrations."
        image={plantation}
      />
      <CertificationsSection />
      <QualitySection />
      <QualityStandardsSection />
      <QuoteSection />
    </>
  );
}

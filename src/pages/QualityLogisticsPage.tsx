import { PageIntro } from '@/components/PageIntro';
import { plantation } from '@/data/site';
import { QualitySection } from '@/sections/QualitySection/QualitySection';
import { QualityStandardsSection } from '@/sections/QualityStandardsSection/QualityStandardsSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function QualityLogisticsPage() {
  return (
    <>
      <PageIntro
        label="Quality & logistics"
        title={
          <>
            From source
            <br />
            <em>to shipment</em>
          </>
        }
        text="Careful checks. Considered packaging. Clear communication. A coordinated approach to every stage of your order."
        image={plantation}
      />
      <QualitySection />
      <QualityStandardsSection />
      <QuoteSection />
    </>
  );
}

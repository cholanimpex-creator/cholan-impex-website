import { PageIntro } from '@/components/PageIntro';
import { photos } from '@/data/products';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';
import { SourcingBriefSection } from '@/sections/SourcingBriefSection/SourcingBriefSection';
import { SourcingSection } from '@/sections/SourcingSection/SourcingSection';

export function CustomSourcingPage() {
  return (
    <>
      <PageIntro
        label="Your sourcing partner in India"
        title={
          <>
            Beyond coffee,
            <br />
            <em>Beyond spices</em>
          </>
        }
        text="Looking for something specific from India? We identify suppliers and coordinate the details, guided by your requirements."
        image={photos.spices}
      />
      <SourcingBriefSection />
      <SourcingSection />
      <QuoteSection light />
    </>
  );
}

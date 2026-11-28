import { cardamomFeatureImage, plantation } from '@/data/site';
import { CollectionSection } from '@/sections/CollectionSection/CollectionSection';
import { FeatureSplitSection } from '@/sections/FeatureSplitSection/FeatureSplitSection';
import { HeroSection } from '@/sections/HeroSection/HeroSection';
import { MarketsSection } from '@/sections/MarketsSection/MarketsSection';
import { PromiseSection } from '@/sections/PromiseSection/PromiseSection';
import { QualitySection } from '@/sections/QualitySection/QualitySection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';
import { SourcingSection } from '@/sections/SourcingSection/SourcingSection';
import { TickerSection } from '@/sections/TickerSection/TickerSection';
import { TrustSection } from '@/sections/TrustSection/TrustSection';

export function HomePage({ revealed = true }: { revealed?: boolean }) {
  return (
    <>
      <HeroSection revealed={revealed} />
      <TickerSection revealed={revealed} />
      <PromiseSection />
      <CollectionSection />
      <FeatureSplitSection
        dark
        eyebrow="Grown in shade, Rich in character"
        title={
          <>
            From India’s
            <br />
            <em>Coffee Hills</em>
          </>
        }
        intro="Discover carefully sourced Arabica and Robusta green coffee beans from Karnataka’s renowned coffee-growing regions."
        specs={['Arabica Plantation A / AA / AB', 'Robusta Cherry AA / AB', '60 kg jute bags', '20 ft container shipments']}
        details="Curing, grading and optical sorting. Discuss European Preparation standards and EUDR traceability requirements with us. Protective inner lining and custom packaging on request."
        ctaLabel="Explore Coffee Specifications"
        ctaTo="/products/arabica"
        image={plantation}
        imageAlt="Coffee farms in the Western Ghats"
        caption="01 / The coffee collection"
      />
      <FeatureSplitSection
        reverse
        eyebrow="A little pod, A world of fragrance"
        title={
          <>
            The Fragrance
            <br />
            <em>of South India</em>
          </>
        }
        intro="Premium green cardamom and carefully sourced spices, selected for quality and consistency."
        specs={['6 mm', '7 mm', '8 mm']}
        details="Food-grade bags and cartons. Custom packaging. Other South Indian spices sourced on request."
        ctaLabel="Explore Spice Specifications"
        ctaTo="/products/cardamom"
        image={cardamomFeatureImage}
        imageAlt="Aromatic green cardamom pods sourced from South India"
        caption="Nature’s smallest luxuries"
      />
      <SourcingSection />
      <TrustSection />
      <QualitySection />
      <MarketsSection />
      <QuoteSection />
    </>
  );
}

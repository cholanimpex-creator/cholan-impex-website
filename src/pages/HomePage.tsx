import { cardamomFeatureImage, plantation } from '@/data/site';
import { CertificationsSection } from '@/sections/CertificationsSection/CertificationsSection';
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
        eyebrow="Grown in shade · Rich in character"
        title={
          <>
            Indian Coffee
            <br />
            <em>Arabica &amp; Robusta</em>
          </>
        }
        intro="Carefully sourced green coffee beans from Karnataka and Kerala’s renowned coffee growing hills, prepared for European roasters and international importers."
        specs={['Arabica Plantation A / AA / AB', 'Robusta Cherry AA / AB', 'Moisture 10.5%–12.5% max', '60 kg jute · GrainPro option']}
        details="Washed and Natural processing, optical sorting, and European Preparation (EP) standards. Pre shipment sample approval and EUDR traceability discussed per order."
        ctaLabel="Explore Coffee Specifications"
        ctaTo="/products/arabica"
        image={plantation}
        imageAlt="Indian coffee plantations in the Western Ghats"
        caption="01 / Indian Coffee Collection"
      />
      <FeatureSplitSection
        reverse
        eyebrow="Aromatic pods · Export graded"
        title={
          <>
            Indian Green
            <br />
            <em>Cardamom &amp; Spices</em>
          </>
        }
        intro="Vibrant green cardamom and South Indian spices sourced from Idukki and Tamil Nadu spice belts, selected for high essential oil content and uniform grading."
        specs={['6 mm · 7 mm · 8 mm · 8.5 mm+', 'AGEB / AGB / AGS Grades', 'Vacuum & food grade cartons']}
        details="Controlled-temperature curing, zero artificial colouring, and flexible LCL or FCL export quantities tailored to your destination requirements."
        ctaLabel="Explore Cardamom Specifications"
        ctaTo="/products/cardamom"
        image={cardamomFeatureImage}
        imageAlt="Aromatic green cardamom pods sourced from South India"
        caption="02 / Green Cardamom & Spices"
      />
      <TrustSection />
      <SourcingSection />
      <QualitySection />
      <CertificationsSection />
      <MarketsSection />
      <QuoteSection />
    </>
  );
}

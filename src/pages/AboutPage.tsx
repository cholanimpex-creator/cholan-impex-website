import { PageIntro } from '@/components/PageIntro';
import { plantation } from '@/data/site';
import { AboutStorySection } from '@/sections/AboutStorySection/AboutStorySection';
import { LeadershipSection } from '@/sections/LeadershipSection/LeadershipSection';
import { MarketsSection } from '@/sections/MarketsSection/MarketsSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';
import { TrustSection } from '@/sections/TrustSection/TrustSection';
import { VisionMissionSection } from '@/sections/VisionMissionSection/VisionMissionSection';

export function AboutPage() {
  return (
    <>
      <PageIntro
        label="About Cholan Impex · Chennai, India"
        title={
          <>
            An Indian Heritage,
            <br />
            <em>A Global Trade Vision</em>
          </>
        }
        text="Indian coffee, cardamom and spices for international markets. Built on quality, integrity and lasting trade relationships."
        image={plantation}
      />
      <AboutStorySection />
      <VisionMissionSection />
      <LeadershipSection />
      <div className="border-t border-[#173D32]/12">
        <TrustSection />
      </div>
      <div className="border-t border-[#173D32]/12">
        <MarketsSection />
      </div>
      <QuoteSection />
    </>
  );
}

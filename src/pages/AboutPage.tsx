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
        label="Established 2026 · Chennai, India"
        title={
          <>
            An Indian Heritage,
            <br />
            <em>A Global Vision</em>
          </>
        }
        text="South India’s finest on the global table. A new trading company inspired by an enduring tradition of connection."
        image={plantation}
      />
      <AboutStorySection />
      <VisionMissionSection />
      <LeadershipSection />
      <div className="border-t border-[#105762]/12">
        <TrustSection />
      </div>
      <div className="border-t border-[#105762]/12">
        <MarketsSection />
      </div>
      <QuoteSection />
    </>
  );
}

import { AboutHeroSection } from '@/sections/AboutHeroSection/AboutHeroSection';
import { AboutStorySection } from '@/sections/AboutStorySection/AboutStorySection';
import { LeadershipSection } from '@/sections/LeadershipSection/LeadershipSection';
import { MarketsSection } from '@/sections/MarketsSection/MarketsSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';
import { TrustSection } from '@/sections/TrustSection/TrustSection';
import { VisionMissionSection } from '@/sections/VisionMissionSection/VisionMissionSection';

export function AboutPage() {
  return (
    <>
      <AboutHeroSection />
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

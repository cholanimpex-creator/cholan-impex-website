import { CertificationsSection } from '@/sections/CertificationsSection/CertificationsSection';
import { QualityHeroSection } from '@/sections/QualityHeroSection/QualityHeroSection';
import { QualitySection } from '@/sections/QualitySection/QualitySection';
import { QualityStandardsSection } from '@/sections/QualityStandardsSection/QualityStandardsSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function QualityLogisticsPage() {
  return (
    <>
      <QualityHeroSection />
      <CertificationsSection />
      <QualitySection />
      <QualityStandardsSection />
      <QuoteSection />
    </>
  );
}

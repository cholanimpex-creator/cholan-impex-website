import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { PillButton } from '@/components/PillButton';
import { Reveal } from '@/components/Reveal';
import { qualityHeroImage } from '@/data/site';

export function QualityHeroSection() {
  return (
    <section className="relative flex flex-col justify-between overflow-hidden bg-[#EAE2D3] lg:block lg:min-h-[min(78svh,640px)]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center px-6 pt-28 pb-6 lg:min-h-[min(78svh,640px)] lg:grid-cols-[50%_50%] lg:px-14 lg:pt-32 lg:pb-16">
        <Reveal variant="up">
          <Eyebrow>Quality &amp; Certifications</Eyebrow>
          <h1 className="text-[clamp(40px,5vw,66px)] leading-[1.08] tracking-[-0.035em] text-[#173D32]">
            Verified Quality,
            <br />
            <em>Transparent Compliance</em>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#38271F]">
            Pre-shipment sample verification, export-standard packaging, complete customs documentation, and transparent Indian statutory registrations.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillButton to="/quote">Request a Quote</PillButton>
            <Link
              to="/sourcing"
              className="group inline-flex h-[60px] items-center justify-center gap-4 rounded-full border border-[#173D32]/30 bg-white/85 px-7 text-[15px] font-medium whitespace-nowrap text-[#173D32] shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#173D32] hover:bg-[#173D32] hover:text-[#F5F0E6] hover:shadow-md active:translate-y-0"
            >
              <span>Sourcing &amp; Export</span>
              <Arrow />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none relative w-full pl-6 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:w-[54%] lg:items-stretch lg:justify-end lg:pl-0">
        <img
          src={qualityHeroImage}
          alt="Royal green, ivory, and coffee brown export shipping containers representing Cholan Impex quality and logistics"
          decoding="async"
          fetchPriority="high"
          className="ml-auto block max-h-[420px] w-auto max-w-full object-contain object-right-bottom lg:h-full lg:max-h-none lg:w-auto lg:max-w-none lg:object-right"
        />
      </div>
    </section>
  );
}

import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Link } from '@/components/Link';
import { PillButton } from '@/components/PillButton';
import { Reveal } from '@/components/Reveal';
import { aboutHeroImage } from '@/data/site';

export function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#EAE2D3]">
      <div className="mx-auto grid max-w-[1360px] items-start gap-8 px-6 md:grid-cols-[1fr_1fr] md:gap-10 lg:px-14">
        <Reveal variant="up" className="pt-28 pb-10 md:pt-32 md:pb-20">
          <Eyebrow>About Cholan Impex · Chennai, India</Eyebrow>
          <h1 className="text-[clamp(40px,5vw,66px)] leading-[1.08] tracking-[-0.035em] text-[#173D32]">
            An Indian Heritage,
            <br />
            <em>A Global Trade Vision</em>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#38271F]">
            Inspired by the Chola maritime legacy, Cholan Impex connects South India’s finest green coffee beans and green cardamom with international buyers. Built on quality, integrity, and lasting trade relationships.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillButton to="/quote">Request a Quote</PillButton>
            <Link
              to="/products"
              className="group inline-flex h-[60px] items-center justify-center gap-4 rounded-full border border-[#173D32]/30 bg-white/85 px-7 text-[15px] font-medium whitespace-nowrap text-[#173D32] shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#173D32] hover:bg-[#173D32] hover:text-[#F5F0E6] hover:shadow-md active:translate-y-0"
            >
              <span>Explore Products</span>
              <Arrow />
            </Link>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={120} className="relative flex justify-center pt-0 pb-6 md:justify-end md:pb-8">
          <div className="relative w-full max-w-[460px] md:max-w-[560px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 bottom-1 h-7 rounded-full bg-[#38271F]/20 blur-xl"
            />
            <img
              src={aboutHeroImage}
              alt="Ceramic bowl of Indian green coffee beans and aromatic green cardamom pods"
              decoding="async"
              fetchPriority="high"
              className="relative mx-auto max-h-[600px] w-full object-contain object-top md:max-h-[680px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Button } from '@/components/Button';
import { PillButton } from '@/components/PillButton';
import { heroBackground } from '@/data/site';

export function HeroSection({ revealed = true }: { revealed?: boolean }) {
  return (
    <section className="relative flex min-h-[76svh] flex-col justify-between overflow-hidden bg-[#F5F0E6] lg:block lg:min-h-[min(84svh,780px)]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center px-6 pt-28 pb-4 md:px-14 lg:min-h-[min(84svh,780px)] lg:grid-cols-[54%_46%] lg:px-14 lg:pt-28 lg:pb-16">
        <div className="max-w-[680px]">
          <p
            className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#C6A15B]/45 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38271F] transition-all duration-700 ease-out ${
              revealed ? 'translate-y-0 opacity-100 delay-[1650ms]' : 'translate-y-4 opacity-0'
            }`}
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />
            B2B Agricultural Export House · Chennai, India
          </p>
          <h1
            className={`text-[clamp(34px,4.1vw,62px)] leading-[1.08] tracking-[-0.035em] text-[#173D32] transition-all duration-700 ease-out ${
              revealed ? 'translate-y-0 opacity-100 delay-[1750ms]' : 'translate-y-6 opacity-0'
            }`}
          >
            South India’s Finest
            <br />
            on the <em>Global Table</em>
          </h1>
          <p
            className={`mt-5 max-w-[490px] text-[15px] leading-7 text-[#38271F] transition-all duration-700 ease-out ${
              revealed ? 'translate-y-0 opacity-100 delay-[1900ms]' : 'translate-y-5 opacity-0'
            }`}
          >
            Indian coffee, cardamom and spices for international markets. Built on quality, integrity and lasting trade relationships.
          </p>
          <div
            className={`mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 ease-out ${
              revealed ? 'translate-y-0 opacity-100 delay-[2050ms]' : 'translate-y-4 opacity-0'
            }`}
          >
            <PillButton to="/quote">Request a Quote</PillButton>
            <Button to="/products" outline>
              Explore Products
            </Button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative w-full overflow-hidden pb-4 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:w-[92%] lg:max-w-[1672px] lg:items-start lg:justify-end lg:pb-0 lg:pr-4">
        <div className="relative ml-[-42%] aspect-[1672/941] w-[142%] sm:ml-[-28%] sm:w-[128%] lg:ml-0 lg:w-[min(100%,calc(min(84svh,780px)*1.7768))]">
          <div
            aria-hidden="true"
            className={`absolute bottom-[6%] right-[4%] h-[6%] w-[46%] rounded-full bg-[#173D32]/15 blur-xl ${
              revealed ? 'animate-[crane-shadow_1.75s_cubic-bezier(0.25,0.46,0.45,0.94)_both]' : 'opacity-0'
            }`}
          />
          <img
            src={heroBackground}
            alt="Shipping container representing Cholan Impex international export logistics"
            decoding="async"
            fetchPriority="high"
            className={`relative h-full w-full origin-[70%_0%] object-contain object-top-right will-change-transform ${
              revealed ? 'animate-[crane-lower_1.75s_cubic-bezier(0.25,0.46,0.45,0.94)_both]' : 'opacity-0'
            }`}
          />
        </div>
      </div>
    </section>
  );
}

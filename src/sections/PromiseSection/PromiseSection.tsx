import { useEffect, useState } from 'react';
import { Eyebrow } from '@/components/Eyebrow';
import { PillButton } from '@/components/PillButton';
import { Reveal } from '@/components/Reveal';
import { aboutSlides } from '@/data/site';

export function PromiseSection() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(s => (s + 1) % aboutSlides.length), 2_400);
    return () => window.clearInterval(timer);
  }, []);

  const fillet = (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6">
      <path d="M0 0h24v24A24 24 0 0 0 0 0Z" />
    </svg>
  );

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-20 lg:px-14">
      <div className="relative px-5 pt-9 pb-4 sm:px-10 sm:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[56%] rounded-3xl bg-[#EAE2D3] sm:h-[60%]" />
        <Reveal variant="up">
          <div className="relative z-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
            <div>
              <Eyebrow>Inspired by the Chola legacy</Eyebrow>
              <h2 className="text-[#173D32]">
                Rooted in India
                <br />
                <em>Connected to the World</em>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-7 text-[#38271F]">
              Headquartered in Chennai, Cholan Impex carries forward South India’s historic maritime trade spirit, delivering quality verified Indian coffee, cardamom, and spices to European and global importers.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={120}>
          <div className="relative z-10 mt-10 aspect-[16/10] max-h-[460px] w-full overflow-hidden rounded-3xl bg-[#173D32]/10 sm:aspect-[2/1]">
            {aboutSlides.map(([src, alt], i) => (
              <img
                key={src}
                src={src}
                alt={alt}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${slide === i ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
              />
            ))}
            <div className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-[#F5F0E6]/95 px-3.5 py-1.5 text-[11px] font-medium text-[#173D32] shadow-xs backdrop-blur-xs">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C6A15B]" />
              Chola Heritage · Global Trade Standards
            </div>

            <div className="absolute bottom-5 left-5 z-10 flex items-center gap-2 rounded-full bg-[#F5F0E6]/90 px-3 py-2 shadow-xs backdrop-blur-xs">
              {aboutSlides.map(([src, alt], i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show ${alt}`}
                  aria-pressed={slide === i}
                  onClick={() => setSlide(i)}
                  className={`h-2 rounded-full transition-all ${slide === i ? 'w-6 bg-[#C6A15B]' : 'w-2 bg-[#173D32]/30 hover:bg-[#173D32]/60'}`}
                />
              ))}
            </div>

            <div className="hidden md:block">
              <div className="absolute top-0 right-0 z-10 flex h-[92px] w-[46%] items-center justify-center rounded-bl-[28px] bg-[#EAE2D3] pb-2 pl-4 lg:w-[36%]">
                <PillButton to="/about">About Cholan Impex</PillButton>
              </div>
              <div className="pointer-events-none absolute top-0 right-[46%] z-10 text-[#EAE2D3] lg:right-[36%]">{fillet}</div>
              <div className="pointer-events-none absolute top-[92px] right-0 z-10 text-[#EAE2D3]">{fillet}</div>
            </div>
          </div>
        </Reveal>

        <Reveal variant="up" delay={180}>
          <div className="relative z-10 mt-8 flex flex-col gap-4 border-t border-[#173D32]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {['Quality & Transparency', 'European & Global Trade Focus', 'long term B2B Partnerships'].map((t, i) => (
              <p key={t} className="flex items-center gap-3 text-sm font-medium text-[#173D32]">
                <span className="text-[11px] font-semibold text-[#A88442]">0{i + 1}</span>
                {t}
              </p>
            ))}
          </div>
        </Reveal>
        <div className="relative z-10 mt-6 md:hidden">
          <PillButton to="/about">About Cholan Impex</PillButton>
        </div>
      </div>
    </section>
  );
}

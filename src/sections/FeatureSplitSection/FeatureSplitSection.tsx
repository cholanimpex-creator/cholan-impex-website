import type { ReactNode } from 'react';
import { Button } from '@/components/Button';
import { Eyebrow } from '@/components/Eyebrow';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';

export function FeatureSplitSection({
  eyebrow,
  title,
  intro,
  specs,
  details,
  ctaLabel,
  ctaTo,
  image,
  imageAlt,
  caption,
  reverse = false,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  specs: string[];
  details: string;
  ctaLabel: string;
  ctaTo: string;
  image: string;
  imageAlt: string;
  caption: string;
  reverse?: boolean;
  dark?: boolean;
}) {
  return (
    <section className={dark ? 'bg-[#173D32] text-[#F5F0E6]' : 'bg-[#F5F0E6]'}>
      <div className="section-shell grid items-center gap-12 md:grid-cols-2 lg:gap-20">
        <Reveal variant={reverse ? 'left' : 'right'} className={`relative ${reverse ? 'md:order-2' : ''}`}>
          <div
            className={`group overflow-hidden rounded-3xl ${
              dark
                ? 'border border-[#C6A15B]/25 bg-[#0F2B23]'
                : 'border border-[#173D32]/15 bg-[#EAE2D3] shadow-[0_18px_36px_-14px_rgba(23,61,50,0.18)]'
            }`}
          >
            <Photo src={image} alt={imageAlt} className="aspect-[1.15] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
          <p
            className={`absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] shadow-xs ${
              dark ? 'bg-[#C6A15B] text-[#173D32]' : 'bg-[#F5F0E6]/95 text-[#173D32] backdrop-blur-xs'
            }`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-[#173D32]' : 'bg-[#C6A15B]'}`} />
            {caption}
          </p>
        </Reveal>
        <Reveal variant="up" delay={120} className={reverse ? 'md:order-1' : ''}>
          <Eyebrow light={dark}>{eyebrow}</Eyebrow>
          <h2 className={dark ? 'text-[#F5F0E6] [&_em]:text-[#C6A15B]' : 'text-[#173D32]'}>{title}</h2>
          <p className={`mt-6 text-[15px] leading-7 ${dark ? 'text-[#E5DEC9]' : 'text-[#38271F]'}`}>{intro}</p>
          <div className="my-8 flex flex-wrap gap-2.5">
            {specs.map(t => (
              <span
                key={t}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                  dark ? 'border-[#C6A15B]/35 bg-white/5 text-[#F5F0E6]' : 'border-[#173D32]/20 bg-[#EAE2D3]/80 text-[#173D32]'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          <p className={`mb-7 text-sm leading-7 ${dark ? 'text-[#E5DEC9]' : 'text-[#5C4940]'}`}>{details}</p>
          <Button to={ctaTo} outline light={dark}>
            {ctaLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

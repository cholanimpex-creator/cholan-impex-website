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
    <section className={dark ? 'bg-[#105762] text-white' : 'bg-[#faf8f2]'}>
      <div className="section-shell grid items-center gap-12 md:grid-cols-2 lg:gap-20">
        <Reveal variant={reverse ? 'left' : 'right'} className={`relative ${reverse ? 'md:order-2' : ''}`}>
          <div
            className={`group overflow-hidden rounded-3xl ${
              dark
                ? 'border border-white/15 bg-[#0b414a]'
                : 'border border-[#105762]/12 bg-[#dbe0d2] shadow-[0_18px_36px_-14px_rgba(16,87,98,0.18)]'
            }`}
          >
            <Photo src={image} alt={imageAlt} className="aspect-[1.15] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
          <p
            className={`absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] shadow-xs ${
              dark ? 'bg-[#b9652c] text-white' : 'bg-[#faf8f2]/95 text-[#105762] backdrop-blur-xs'
            }`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-[#e8c39d]' : 'bg-[#b9652c]'}`} />
            {caption}
          </p>
        </Reveal>
        <Reveal variant="up" delay={120} className={reverse ? 'md:order-1' : ''}>
          <Eyebrow light={dark}>{eyebrow}</Eyebrow>
          <h2 className={dark ? 'text-white [&_em]:text-[#e8c39d]' : 'text-[#105762]'}>{title}</h2>
          <p className={`mt-6 text-[15px] leading-7 ${dark ? 'text-[#e2e8df]' : 'text-[#56615c]'}`}>{intro}</p>
          <div className="my-8 flex flex-wrap gap-2.5">
            {specs.map(t => (
              <span
                key={t}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                  dark ? 'border-white/25 bg-white/5 text-[#faf8f2]' : 'border-[#105762]/20 bg-[#eeeee5]/70 text-[#105762]'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          <p className={`mb-7 text-sm leading-7 ${dark ? 'text-[#e2e8df]' : 'text-[#56615c]'}`}>{details}</p>
          <Button to={ctaTo} outline light={dark}>
            {ctaLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

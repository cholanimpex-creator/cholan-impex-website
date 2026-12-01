import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/Eyebrow';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';

export function PageIntro({
  label,
  title,
  text,
  image,
}: {
  label: string;
  title: ReactNode;
  text: string;
  image?: string;
}) {
  return (
    <section className="bg-[#EAE2D3]">
      <div
        className={`mx-auto grid max-w-[1360px] gap-12 px-6 pt-28 pb-16 lg:px-14 lg:pt-32 lg:pb-20 ${
          image ? 'md:grid-cols-[1.15fr_0.85fr] md:items-center' : ''
        }`}
      >
        <Reveal variant="up">
          <Eyebrow>{label}</Eyebrow>
          <h1 className="text-[clamp(40px,5vw,66px)] leading-[1.08] tracking-[-0.035em] text-[#173D32]">{title}</h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#38271F]">{text}</p>
        </Reveal>
        {image && (
          <Reveal variant="scale" delay={140}>
            <div className="overflow-hidden rounded-3xl border border-[#173D32]/15 bg-[#F5F0E6] shadow-[0_18px_36px_-14px_rgba(23,61,50,0.18)]">
              <Photo src={image} alt={label} className="aspect-[1.15] w-full transition-transform duration-700 hover:scale-[1.03]" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

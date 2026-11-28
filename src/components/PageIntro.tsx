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
    <section className="bg-[#eeeee5]">
      <div
        className={`mx-auto grid max-w-[1360px] gap-12 px-6 pt-28 pb-16 lg:px-14 lg:pt-32 lg:pb-20 ${
          image ? 'md:grid-cols-[1.15fr_0.85fr] md:items-center' : ''
        }`}
      >
        <Reveal variant="up">
          <Eyebrow>{label}</Eyebrow>
          <h1 className="text-[clamp(40px,5vw,66px)] leading-[1.08] tracking-[-0.035em] text-[#105762]">{title}</h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#56615c]">{text}</p>
        </Reveal>
        {image && (
          <Reveal variant="scale" delay={140}>
            <div className="overflow-hidden rounded-3xl border border-[#105762]/12 bg-[#dbe0d2] shadow-[0_18px_36px_-14px_rgba(16,87,98,0.18)]">
              <Photo src={image} alt={label} className="aspect-[1.15] w-full transition-transform duration-700 hover:scale-[1.03]" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

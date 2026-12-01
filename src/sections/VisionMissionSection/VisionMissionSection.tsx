import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function VisionMissionSection() {
  const pillars: [string, string, string][] = [
    [
      'Our Vision',
      'Indian Origins, Global Trust',
      'To establish Cholan Impex as a trusted B2B gateway for Indian coffee, cardamom, and spices across Europe and global markets, recognised for integrity, consistency, and heritage.',
    ],
    [
      'Our Mission',
      'Precision Sourcing & Partnership',
      'To deliver export grade agricultural products aligned to each buyer’s exact specifications through responsible sourcing, transparent documentation, and reliable logistics coordination.',
    ],
    [
      'Quality & Transparency',
      'Clear Terms at Every Stage',
      'Every shipment is backed by Pre shipment sample approval, verified moisture and grade parameters, and open communication from estate sourcing to destination port delivery.',
    ],
    [
      'long term Partnerships',
      'Built for Repeat Trade',
      'We focus on enduring B2B relationships with roasters, spice packers, and wholesale importers rather than one off transactions.',
    ],
  ];

  return (
    <section className="bg-[#EAE2D3]">
      <div className="section-shell grid gap-8 md:grid-cols-2">
        {pillars.map(([tag, title, text], i) => (
          <Reveal key={tag} variant="up" delay={i * 90} className="flex">
            <div className="w-full rounded-2xl border border-[#173D32]/12 bg-white p-8 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B]/50 hover:shadow-[0_16px_34px_-14px_rgba(23,61,50,0.18)]">
              <Eyebrow>{tag}</Eyebrow>
              <h3 className="font-serif text-3xl leading-snug text-[#173D32] sm:text-4xl">{title}</h3>
              <p className="mt-4 text-[15px] leading-7 text-[#5C4940]">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

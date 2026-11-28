import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function VisionMissionSection() {
  const pillars: [string, string, string][] = [
    ['Our vision', 'India’s finest, Without borders', 'To build trusted trading relationships that connect exceptional Indian origins with global opportunities.'],
    ['Our mission', 'Thoughtful sourcing, Clear communication', 'To help buyers access the right products through quality-focused sourcing, transparent terms and coordinated logistics.'],
  ];

  return (
    <section className="bg-[#eeeee5]">
      <div className="section-shell grid gap-14 md:grid-cols-2">
        {pillars.map(([tag, title, text], i) => (
          <Reveal key={tag} variant="up" delay={i * 120} className="flex">
            <div className="w-full rounded-2xl border border-[#105762]/12 bg-white p-8 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(16,87,98,0.18)]">
              <Eyebrow>{tag}</Eyebrow>
              <h3 className="font-serif text-3xl leading-snug text-[#105762] sm:text-4xl">{title}</h3>
              <p className="mt-5 text-[15px] leading-7 text-[#56615c]">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

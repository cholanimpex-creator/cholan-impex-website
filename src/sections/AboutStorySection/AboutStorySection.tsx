import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { companyInfo } from '@/data/site';

export function AboutStorySection() {
  return (
    <section className="section-shell grid gap-10 md:grid-cols-2">
      <Reveal variant="up">
        <Eyebrow>Our story</Eyebrow>
        <h2 className="text-[#105762]">
          Rooted in history
          <br />
          <em>Looking forward</em>
        </h2>
      </Reveal>
      <Reveal variant="up" delay={120} className="space-y-6 text-[15px] leading-7 text-[#56615c]">
        <p>
          The Chola dynasty connected South India to the wider world through maritime trade. That spirit of enterprise and exchange inspires our name and our outlook.
        </p>
        <p>
          Based in Chennai, {companyInfo.name} specialises in Indian coffee, green cardamom and South Indian spices. We connect the richness of our origins with the requirements of international buyers.
        </p>
        <p>
          Beyond our core products, we support custom sourcing across India and import solutions into India, with supplier identification, sampling, quality verification and shipping coordination shaped around each brief.
        </p>
      </Reveal>
    </section>
  );
}

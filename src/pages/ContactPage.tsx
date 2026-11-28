import { PageIntro } from '@/components/PageIntro';
import { OfficeSection } from '@/sections/OfficeSection/OfficeSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function ContactPage({ search }: { search: string }) {
  return (
    <>
      <PageIntro
        label="Start a conversation"
        title={
          <>
            Good partnerships
            <br />
            <em>start here</em>
          </>
        }
        text="Tell us what you need. We’ll explore the right product, sourcing and shipping solution with you."
      />
      <QuoteSection full light search={search} />
      <OfficeSection />
    </>
  );
}

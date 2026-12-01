import { PageIntro } from '@/components/PageIntro';
import { OfficeSection } from '@/sections/OfficeSection/OfficeSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function ContactPage({ search }: { search: string }) {
  return (
    <>
      <PageIntro
        label="Contact Cholan Impex · Chennai, India"
        title={
          <>
            Good partnerships
            <br />
            <em>start here</em>
          </>
        }
        text="Reach our export desk in Chennai by email, WhatsApp, Telegram, LinkedIn, or our Request for Quotation form."
      />
      <QuoteSection full light search={search} />
      <OfficeSection />
    </>
  );
}

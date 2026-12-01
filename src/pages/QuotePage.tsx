import { PageIntro } from '@/components/PageIntro';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function QuotePage({ search }: { search: string }) {
  return (
    <>
      <PageIntro
        label="Request for Quotation (RFQ)"
        title={
          <>
            Request an Export
            <br />
            <em>Quotation</em>
          </>
        }
        text="Provide your product, grade, required quantity (KG/MT), packaging, and destination country. Our export team will prepare a detailed commercial offer."
      />
      <QuoteSection full light search={search} />
    </>
  );
}

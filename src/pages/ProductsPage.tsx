import { Arrow } from '@/components/Arrow';
import { Button } from '@/components/Button';
import { PageIntro } from '@/components/PageIntro';
import { useCatalogue } from '@/lib/catalogueStore';
import { CatalogueSection } from '@/sections/CatalogueSection/CatalogueSection';

export function ProductsPage() {
  const { catalogueUrl } = useCatalogue();
  return (
    <>
      <PageIntro
        label="Our export collection"
        title={
          <>
            Exceptional origins,
            <br />
            <em>Export grade products</em>
          </>
        }
        text="Indian Arabica and Robusta green coffee, green cardamom, and South Indian spices, each with detailed origin, grade, moisture, packaging, and MOQ specifications."
      />
      <CatalogueSection />
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-4 px-6 pb-20 lg:px-14">
        <Button to="/sourcing">Explore Sourcing &amp; Export Process</Button>
        <a
          href={catalogueUrl}
          download="Cholan-Impex-Product-Catalogue.pdf"
          className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#C6A15B] px-7 py-3 text-sm font-semibold text-[#173D32] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d6b472] hover:shadow-md"
        >
          <span>Download Product Catalogue (PDF)</span>
          <Arrow />
        </a>
      </div>
    </>
  );
}

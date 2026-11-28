import { Button } from '@/components/Button';
import { PageIntro } from '@/components/PageIntro';
import { CatalogueSection } from '@/sections/CatalogueSection/CatalogueSection';

export function ProductsPage() {
  return (
    <>
      <PageIntro
        label="Our export collection"
        title={
          <>
            Exceptional origins,
            <br />
            <em>Distinctive products</em>
          </>
        }
        text="Indian coffee, green cardamom and South Indian spices. Explore our growing catalogue, or tell us what you are looking for."
      />
      <CatalogueSection />
      <div className="mx-auto max-w-[1360px] px-6 pb-20 lg:px-14">
        <Button to="/sourcing">Explore custom-sourced products</Button>
      </div>
    </>
  );
}

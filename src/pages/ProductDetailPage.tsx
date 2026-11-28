import type { Product } from '@/data/products';
import { ProductDetailSection } from '@/sections/ProductDetailSection/ProductDetailSection';
import { QuoteSection } from '@/sections/QuoteSection/QuoteSection';

export function ProductDetailPage({ product }: { product: Product }) {
  return (
    <>
      <ProductDetailSection product={product} />
      <QuoteSection product={product.name} />
    </>
  );
}

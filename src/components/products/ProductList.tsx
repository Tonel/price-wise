import type { Product } from '@/lib/types';
import ProductCard from './ProductCard';

type ProductListProps = {
  products: Product[];
};

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border h-64 text-center">
        <h3 className="text-xl font-semibold">No products tracked yet!</h3>
        <p className="text-muted-foreground mt-2">Add an Amazon product URL above to start tracking prices.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map(product => (
        <ProductCard key={product.asin} product={product} />
      ))}
    </div>
  );
}

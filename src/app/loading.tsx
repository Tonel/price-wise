import Header from '@/components/common/Header';
import { Skeleton } from '@/components/ui/skeleton';
import ProductListSkeleton from '@/components/products/ProductListSkeleton';

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-8 p-4 md:p-8 lg:p-12">
        <section className="mx-auto w-full max-w-3xl">
          <Skeleton className="h-36 w-full" />
        </section>

        <section className="mx-auto w-full max-w-7xl">
          <div className="flex items-center justify-between mb-6">
            <Skeleton className="h-9 w-64" />
            <Skeleton className="h-10 w-44" />
          </div>
          <ProductListSkeleton />
        </section>
      </main>
    </div>
  );
}

import { Suspense } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/lib/types';

import Header from '@/components/common/Header';
import AddProductForm from '@/components/products/AddProductForm';
import ProductList from '@/components/products/ProductList';
import ProductListSkeleton from '@/components/products/ProductListSkeleton';
import { updateAllPrices } from '@/app/actions/product-actions';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

async function getProducts(): Promise<Product[]> {
  try {
    const productsCol = collection(db, 'products');
    const q = query(productsCol);
    const productSnapshot = await getDocs(q);
    const productList = productSnapshot.docs.map(doc => doc.data() as Product);
    return productList;
  } catch (error) {
    console.error("Error fetching products: ", error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-8 p-4 md:p-8 lg:p-12">
        <section className="mx-auto w-full max-w-3xl">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl tracking-tight text-center">
                Add a New Product to Track
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AddProductForm />
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <h2 className="font-headline text-3xl font-semibold tracking-tight">
              Tracked Products
            </h2>
            <form action={updateAllPrices}>
              <Button>
                <RefreshCw className="mr-2 h-4 w-4" />
                Update All Prices
              </Button>
            </form>
          </div>
          <Suspense fallback={<ProductListSkeleton />}>
            <ProductList products={products} />
          </Suspense>
        </section>
      </main>
    </div>
  );
}

export const revalidate = 0;

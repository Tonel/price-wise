import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/lib/types';

import Header from '@/components/common/Header';
import PriceHistoryChart from '@/components/products/PriceHistoryChart';
import PriceDropInsight from '@/components/products/PriceDropInsight';
import PriceHistoryTable from '@/components/products/PriceHistoryTable';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Star } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type ProductPageProps = {
  params: {
    asin: string;
  };
};

async function getProduct(asin: string): Promise<Product | null> {
  try {
    const productRef = doc(db, 'products', asin);
    const docSnap = await getDoc(productRef);
    if (docSnap.exists()) {
      return docSnap.data() as Product;
    }
    return null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { asin } = await params;
  const product = await getProduct(asin);

  if (!product) {
    notFound();
  }

  const latestPrice = product.priceHistory[product.priceHistory.length - 1]?.price;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                  <Image
                    src={product.image_url || ""}
                    alt={product.title || ""}
                    fill
                    className="object-cover"
                    data-ai-hint="product photo"
                  />
                </div>
                <div className="flex flex-col justify-center space-y-4">
                  <h1 className="font-headline text-2xl font-bold tracking-tight">
                    {product.title}
                  </h1>
                  <div className="flex items-center gap-4">
                    <Badge className="text-2xl font-bold py-1 px-3">
                      {latestPrice ? `$${latestPrice.toFixed(2)}` : 'N/A'}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold">{product.rating}</span>
                      <span>avg. rating</span>
                    </div>
                  </div>
                  <Button asChild className="w-fit">
                    <Link href={product.url} target="_blank" rel="noopener noreferrer">
                      View on Amazon <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
            <PriceHistoryChart data={product.priceHistory} />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
             {/* <Suspense fallback={<Skeleton className="h-32 w-full" />}>
                <PriceDropInsight product={product} />
            </Suspense> */}
            <PriceHistoryTable data={product.priceHistory} />
          </div>
        </div>
      </main>
    </div>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const latestPrice = product.priceHistory[product.priceHistory.length - 1]?.price;
  const formattedPrice = latestPrice ? `$${latestPrice.toFixed(2)}` : 'N/A';
  const imageHint = 'product';

  return (
    <Link href={`/product/${product.asin}`} className="group">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
            <Image
              src={product.image_url || ""}
              alt={product.title || ""}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <CardTitle className="text-base font-semibold line-clamp-2 h-12">
            {product.title}
          </CardTitle>
        </CardContent>
        <CardFooter className="flex justify-between items-center p-4 pt-0">
          <Badge variant="secondary" className="text-lg font-bold">
            {formattedPrice}
          </Badge>
          <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            View Details <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}

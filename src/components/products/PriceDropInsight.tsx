import { analyzePriceDrops } from '@/ai/flows/price-drop-insights';
import type { Product } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from '@/components/ui/badge';
import { Lightbulb, TrendingDown, Info } from 'lucide-react';

type PriceDropInsightProps = {
  product: Product;
};

export default async function PriceDropInsight({ product }: PriceDropInsightProps) {
  if (product.priceHistory.length < 2) {
    return (
        <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Not Enough Data</AlertTitle>
            <AlertDescription>
                We need more price history to generate an insight.
            </AlertDescription>
        </Alert>
    );
  }

  const recentPriceData = product.priceHistory.slice(-5).map(p => p.price);

  try {
    const insight = await analyzePriceDrops({
      priceHistory: product.priceHistory,
      averageReviewScore: product.averageReviewScore,
      recentPriceData: recentPriceData,
    });

    if (insight.highlightPriceDrop) {
        return (
            <Alert className="bg-accent/10 border-accent/50 text-accent-foreground">
                <TrendingDown className="h-4 w-4 !text-accent" />
                <AlertTitle className="font-headline flex items-center gap-2">
                    Price Drop Alert!
                    {insight.percentageChange && (
                        <Badge variant="destructive">
                            -{insight.percentageChange.toFixed(1)}%
                        </Badge>
                    )}
                </AlertTitle>
                <AlertDescription>
                    {insight.reason}
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className="font-headline">AI Shopping Assistant</AlertTitle>
            <AlertDescription>
                {insight.reason}
            </AlertDescription>
        </Alert>
    );
  } catch(error) {
    console.error("Error getting AI insight:", error);
    return (
        <Alert variant="destructive">
            <Info className="h-4 w-4" />
            <AlertTitle>Could not load AI insight</AlertTitle>
            <AlertDescription>
                There was an issue connecting to the AI assistant. Please try again later.
            </AlertDescription>
        </Alert>
    );
  }
}

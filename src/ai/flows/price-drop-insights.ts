'use server';

/**
 * @fileOverview A price drop insights AI agent.
 *
 * - analyzePriceDrops - A function that analyzes price history data and highlights significant price drops.
 * - PriceDropInsightsInput - The input type for the analyzePriceDrops function.
 * - PriceDropInsightsOutput - The return type for the analyzePriceDrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PriceDropInsightsInputSchema = z.object({
  priceHistory: z
    .array(z.object({price: z.number(), timestamp: z.number()}))
    .describe('The price history of the product.'),
  averageReviewScore: z.number().describe('The average review score of the product.'),
  recentPriceData: z
    .array(z.number())
    .describe('Recent price data of the product.'),
});
export type PriceDropInsightsInput = z.infer<typeof PriceDropInsightsInputSchema>;

const PriceDropInsightsOutputSchema = z.object({
  highlightPriceDrop: z
    .boolean()
    .describe('Whether to highlight a price drop in the historical data.'),
  percentageChange: z
    .number()
    .optional()
    .describe(
      'The percentage change of the price drop, only included if highlightPriceDrop is true and the LLM thinks it would benefit the user.'
    ),
  reason: z.string().describe('The reason for the decision.'),
});
export type PriceDropInsightsOutput = z.infer<typeof PriceDropInsightsOutputSchema>;

export async function analyzePriceDrops(
  input: PriceDropInsightsInput
): Promise<PriceDropInsightsOutput> {
  return analyzePriceDropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'priceDropInsightsPrompt',
  input: {schema: PriceDropInsightsInputSchema},
  output: {schema: PriceDropInsightsOutputSchema},
  prompt: `You are an expert shopping assistant that analyzes price history data to identify significant price drops.

You will receive the price history of a product, its average review score, and recent price data.

Based on this information, you will determine whether to highlight a price drop in the historical data. Consider factors like the percentage change in price, recent price trends, and the average review score of the product.

If you decide to highlight a price drop, consider whether including the percentage change would benefit the user. For example, if the price drop is substantial and the product has good reviews, including the percentage change would be helpful.

Price History: {{{JSON.stringify priceHistory}}}
Average Review Score: {{{averageReviewScore}}}
Recent Price Data: {{{JSON.stringify recentPriceData}}}

Respond with whether to highlight a price drop, the percentage change (if applicable), and the reasoning for the decision.

Output:
Highlight Price Drop: {{highlightPriceDrop}}
Percentage Change (optional): {{percentageChange}}
Reason: {{reason}}`,
});

const analyzePriceDropsFlow = ai.defineFlow(
  {
    name: 'analyzePriceDropsFlow',
    inputSchema: PriceDropInsightsInputSchema,
    outputSchema: PriceDropInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

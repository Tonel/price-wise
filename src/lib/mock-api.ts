
'use server'

import axios from 'axios';
import type { Product } from './types';

// access your Bright Data API key from the envs 
const BRIGHT_DATA_API_KEY = process.env.BRIGHT_DATA_API_KEY;

// create a custom Axios client for connecting to the
// Bright Data Amazon Scraper
const client = axios.create({
  headers: {
    Authorization: `Bearer ${BRIGHT_DATA_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

async function triggerAndPoll(url: string): Promise<Product> {
  // trigger a new snapshot
  const triggerRes = await client.post(
    'https://api.brightdata.com/datasets/v3/trigger',
    [{
      'url': url
    }],
    {
      params: {
        dataset_id: 'gd_l7q7dkf244hwjntr0', // Amazon dataset ID
        include_errors: true, // for debugging
      },
    }
  );

  // get the snapshot ID
  const snapshotId = triggerRes.data?.snapshot_id;

  // attempt up to 600 times to retrieve the snapshot data
  const maxAttempts = 600;
  let attempts = 0;
  while (attempts < maxAttempts) {
    try {
      // check if the data is available
      const snapshotRes = await client.get(
        `https://api.brightdata.com/datasets/v3/snapshot/${snapshotId}`,
        {
          params: { format: 'json' },
        }
      );

      // if the data is not available (the scraping task is not over)
      const status = snapshotRes.data?.status;
      if (['running', 'building'].includes(status)) {
        attempts++;
        // wait for 1 second
        await new Promise((resolve) => setTimeout(resolve, 1000));
        continue;
      }

      // if the data is available
      return snapshotRes.data[0] as Product;
    } catch (err) {
      attempts++;
      // wait for 1 second
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  throw new Error(
    `Timeout after ${maxAttempts} seconds waiting for snapshot data`
  );
}

export async function fetchProductFromUrl(url: string): Promise<Product | null> {
  const productData = await triggerAndPoll(url);
  const timestamp = Date.now();
  const initialPrice = productData.final_price;
  if (initialPrice) {
    productData['priceHistory'] = [{ price: initialPrice, timestamp }]
  }
  
  return productData
}

export async function getLatestPriceForProduct(url: string): Promise<number | null> {
  const productData = await triggerAndPoll(url);

  return productData.final_price || null
}
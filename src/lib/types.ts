export interface PriceRecord {
  price: number;
  timestamp: number;
}

export type Product = {
  title?: string;
  seller_name?: string;
  brand?: string;
  description?: string;
  currency?: string;
  reviews_count?: number;
  categories?: string[];
  priceHistory: PriceRecord[];
  parent_asin?: string;
  final_price?: number;
  asin: string;
  buybox_seller?: string;
  number_of_sellers?: number;
  root_bs_rank?: number | null;
  answered_questions?: number;
  domain?: string;
  images_count?: number;
  url: string;
  video_count?: number;
  image_url?: string;
  rating?: number;
  seller_id?: string;
  department?: string;
  plus_content?: boolean;
  video?: boolean;
  final_price_high?: number | null;
  features?: string[];
  buybox_prices?: {
    unit_price?: number | null;
  };
  bought_past_month?: number;
  is_available?: boolean;
  root_bs_category?: string | null;
  bs_category?: string | null;
  bs_rank?: number | null;
  badge?: string | null;
  subcategory_rank?: number | null;
  amazon_choice?: boolean;
  images?: string[];
  product_details?: {
    type?: string;
    value?: string;
  }[];
  prices_breakdown?: {
    typical_price?: number | null;
    list_price?: number | null;
    deal_type?: string | null;
  };
  country_of_origin?: string | null;
  from_the_brand?: string | null;
  product_description?: string | null;
  seller_url?: string;
  sustainability_features?: string | null;
  climate_pledge_friendly?: boolean;
  videos?: string[];
  other_sellers_prices?: unknown | null;
  downloadable_videos?: string[];
  editorial_reviews?: string | null;
  about_the_author?: string | null;
  zipcode?: string;
  sponsered?: boolean;
  store_url?: string;
  ships_from?: string;
  customers_say?: {
    text?: string | null;
    keywords?: {
      positive?: string | null;
      negative?: string | null;
      mixed?: string | null;
    };
  };
  max_quantity_available?: number;
  variations_values?: unknown | null;
  return_policy?: string | null;
  inactive_buy_box?: {
    price?: number | null;
  };
  premium_brand?: boolean;
  amazon_prime?: boolean;
  timestamp?: string;
  input?: {
    url?: string;
    asin?: string;
    zipcode?: string;
    language?: string;
  };
};

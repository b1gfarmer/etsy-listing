export interface MainImage {
  url_570xN: string;
}

export interface ListingItem {
  listing_id: number;
  url: string;
  MainImage?: MainImage | null;
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

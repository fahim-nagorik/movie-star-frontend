export enum Genre {
  action = "action",
  comedy = "comedy",
  drama = "drama",
  horror = "horror",
  thriller = "thriller",
  romance = "romance",
  documentary = "documentary",
  sci_fi = "sci_fi",
  fantasy = "fantasy",
  mystery = "mystery",
}

export enum StreamingPlatform {
  netflix = "netflix",
  disney_plus = "disney_plus",
  amazon_prime = "amazon_prime",
  hulu = "hulu",
  youtube = "youtube",
  self_hosted = "self_hosted",
}

export enum PriceType {
  buy = "buy",
  rent = "rent",
}

export interface IMedia {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  price: number;
  priceType: PriceType;
  rating: number;
  releaseYear: number;
  viewCount: number;
  genre: string[];
  cast: string[];
  director: string[];
  streamingPlatform: StreamingPlatform[];
  accessLink: string[];
  discount: number | null;
  discountType: string | null;
  discountExpiry: string | null;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
}


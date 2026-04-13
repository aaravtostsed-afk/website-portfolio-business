export interface Listing {
  id: bigint;
  title: string;
  url: string;
  description: string;
  isSponsored: boolean;
  isPremium: boolean;
  createdAt: bigint;
}

export interface ListingInput {
  title: string;
  url: string;
  description: string;
  isSponsored: boolean;
  isPremium: boolean;
}

export type SortOption = "recent" | "sponsored" | "premium";

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ListingInput {
    url: string;
    title: string;
    isSponsored: boolean;
    isPremium: boolean;
    description: string;
}
export type ListingId = bigint;
export interface Listing {
    id: ListingId;
    url: string;
    title: string;
    isSponsored: boolean;
    isPremium: boolean;
    createdAt: bigint;
    description: string;
}
export interface backendInterface {
    addListing(input: ListingInput): Promise<Listing>;
    deleteListing(id: ListingId): Promise<boolean>;
    getListing(id: ListingId): Promise<Listing | null>;
    listListings(): Promise<Array<Listing>>;
    updateListing(id: ListingId, input: ListingInput): Promise<boolean>;
}

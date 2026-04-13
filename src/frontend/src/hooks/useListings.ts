import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Listing, ListingInput } from "../types";

// Seed data with the 6 real websites
const SEED_LISTINGS: Listing[] = [
  {
    id: 1n,
    title: "HushMap",
    url: "https://hushmap-5e9.caffeine.xyz",
    description:
      "Private, anonymous location sharing platform with real-time map views and secure link sharing.",
    isSponsored: true,
    isPremium: false,
    createdAt: BigInt(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
  {
    id: 2n,
    title: "DevelopersHub",
    url: "https://devlopershub-h61.caffeine.xyz/",
    description:
      "Developer community portal featuring tools, tutorials, and resources for modern software engineers.",
    isSponsored: false,
    isPremium: true,
    createdAt: BigInt(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 3n,
    title: "Elite Showcase Website",
    url: "https://elite-showcase-website-0gd.caffeine.xyz/",
    description:
      "Premium portfolio and showcase platform for creative professionals and digital agencies.",
    isSponsored: true,
    isPremium: true,
    createdAt: BigInt(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    id: 4n,
    title: "VFX Builder",
    url: "https://vfxbuilder-dys.caffeine.xyz/",
    description:
      "Visual effects and motion graphics builder for creators, with export-ready assets.",
    isSponsored: false,
    isPremium: false,
    createdAt: BigInt(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 5n,
    title: "Tessco Products Site",
    url: "https://tessco-products-site-x97.caffeine.xyz/",
    description:
      "Product catalog and storefront solution for Tessco's diverse range of technology products.",
    isSponsored: false,
    isPremium: false,
    createdAt: BigInt(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 6n,
    title: "App Builder Landing",
    url: "https://app-builder-landing-943.caffeine.xyz/",
    description:
      "No-code app builder landing page showcasing rapid application development with AI-powered tools.",
    isSponsored: false,
    isPremium: true,
    createdAt: BigInt(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
];

// In-memory store for demo (will connect to backend when actor methods are available)
let localListings: Listing[] = [...SEED_LISTINGS];
let nextId = 7n;

const QUERY_KEY = ["listings"] as const;

export function useListings() {
  return useQuery<Listing[]>({
    queryKey: QUERY_KEY,
    queryFn: async () => [...localListings],
    staleTime: 0,
  });
}

export function useAddListing() {
  const queryClient = useQueryClient();
  return useMutation<Listing, Error, ListingInput>({
    mutationFn: async (input: ListingInput) => {
      const newListing: Listing = {
        ...input,
        id: nextId++,
        createdAt: BigInt(Date.now()),
      };
      localListings = [newListing, ...localListings];
      return newListing;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}

export function useUpdateListing() {
  const queryClient = useQueryClient();
  return useMutation<Listing, Error, { id: bigint; input: ListingInput }>({
    mutationFn: async ({ id, input }) => {
      const existing = localListings.find((l) => l.id === id);
      if (!existing) throw new Error("Listing not found");
      const updated: Listing = { ...existing, ...input };
      localListings = localListings.map((l) => (l.id === id ? updated : l));
      return updated;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}

export function useDeleteListing() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, bigint>({
    mutationFn: async (id: bigint) => {
      localListings = localListings.filter((l) => l.id !== id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}

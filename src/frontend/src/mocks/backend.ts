import type { backendInterface } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleListings = [
  {
    id: BigInt(1),
    title: "HushMap",
    url: "https://hushmap-5e9.caffeine.xyz",
    description: "An interactive map platform for discovering quiet places and serene spots.",
    isSponsored: true,
    isPremium: false,
    createdAt: now - BigInt(5) * BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(2),
    title: "DevelopersHub",
    url: "https://devlopershub-h61.caffeine.xyz/",
    description: "A community hub for developers to share resources, tutorials, and tools.",
    isSponsored: false,
    isPremium: true,
    createdAt: now - BigInt(4) * BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(3),
    title: "Elite Showcase Website",
    url: "https://elite-showcase-website-0gd.caffeine.xyz/",
    description: "A premium portfolio showcase platform for elite creative professionals.",
    isSponsored: false,
    isPremium: false,
    createdAt: now - BigInt(3) * BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(4),
    title: "VFX Builder",
    url: "https://vfxbuilder-dys.caffeine.xyz/",
    description: "A powerful tool for creating stunning visual effects and animations.",
    isSponsored: true,
    isPremium: true,
    createdAt: now - BigInt(2) * BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(5),
    title: "Tessco Products Site",
    url: "https://tessco-products-site-x97.caffeine.xyz/",
    description: "A modern e-commerce site showcasing Tessco's product catalog.",
    isSponsored: false,
    isPremium: false,
    createdAt: now - BigInt(1) * BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(6),
    title: "App Builder Landing",
    url: "https://app-builder-landing-943.caffeine.xyz/",
    description: "A sleek landing page for a no-code app builder platform.",
    isSponsored: false,
    isPremium: true,
    createdAt: now,
  },
];

export const mockBackend: backendInterface = {
  listListings: async () => sampleListings,
  getListing: async (id) => sampleListings.find((l) => l.id === id) ?? null,
  addListing: async (input) => ({
    id: BigInt(sampleListings.length + 1),
    ...input,
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
  updateListing: async () => true,
  deleteListing: async () => true,
};

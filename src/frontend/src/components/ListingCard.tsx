import { ExternalLink, Star, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { Listing } from "../types";

interface ListingCardProps {
  listing: Listing;
  index: number;
}

function SponsoredBadge({ id }: { id: bigint }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm pulse-glow"
      style={{
        background: "oklch(0.78 0.20 78)",
        color: "oklch(0.18 0.06 60)",
        boxShadow: "0 0 10px oklch(0.78 0.20 78 / 0.5)",
      }}
      data-ocid={`badge-sponsored-${id}`}
    >
      <Zap className="w-3 h-3 fill-current" />
      Sponsored
    </span>
  );
}

function PremiumBadge({ id }: { id: bigint }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm pulse-glow"
      style={{
        background: "oklch(0.52 0.20 145)",
        color: "oklch(0.99 0.005 0)",
        boxShadow: "0 0 10px oklch(0.52 0.20 145 / 0.5)",
        animationDelay: "0.5s",
      }}
      data-ocid={`badge-premium-${id}`}
    >
      <Star className="w-3 h-3 fill-current" />
      Premium
    </span>
  );
}

export function ListingCard({ listing, index }: ListingCardProps) {
  const hasBadge = listing.isSponsored || listing.isPremium;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.015 }}
      className="relative group"
      data-ocid={`listing-card-${listing.id}`}
    >
      <div className="card-elevated rounded-xl h-full flex flex-col gap-0 overflow-hidden relative">
        {/* Sponsored stripe — golden yellow */}
        {listing.isSponsored && (
          <div
            className="h-1 w-full flex-shrink-0"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.78 0.20 78), oklch(0.88 0.20 80))",
            }}
          />
        )}
        {/* Premium stripe — green */}
        {!listing.isSponsored && listing.isPremium && (
          <div
            className="h-1 w-full flex-shrink-0"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.52 0.20 145), oklch(0.62 0.18 145))",
            }}
          />
        )}
        {/* No-badge placeholder stripe */}
        {!listing.isSponsored && !listing.isPremium && (
          <div className="h-1 w-full flex-shrink-0 bg-border" />
        )}

        <div className="flex flex-col gap-4 p-6 flex-1">
          {/* Badge row */}
          {hasBadge && (
            <div className="flex items-center gap-1.5 flex-wrap min-h-[28px]">
              {listing.isSponsored && <SponsoredBadge id={listing.id} />}
              {listing.isPremium && <PremiumBadge id={listing.id} />}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 space-y-2">
            <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
              {listing.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {listing.description}
            </p>
          </div>

          {/* Visit link */}
          <a
            href={listing.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold transition-all duration-200 group/link w-fit mt-auto"
            style={{ color: "oklch(0.45 0.18 145)" }}
            data-ocid={`visit-link-${listing.id}`}
          >
            Visit Site
            <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </div>

        {/* Subtle corner accent for premium */}
        {listing.isPremium && (
          <div
            className="absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full"
            style={{ background: "oklch(0.52 0.20 145)" }}
          />
        )}
        {listing.isSponsored && (
          <div
            className="absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full"
            style={{ background: "oklch(0.78 0.20 78)" }}
          />
        )}
      </div>
    </motion.div>
  );
}

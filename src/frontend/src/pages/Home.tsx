import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { ListingCard } from "../components/ListingCard";
import { SortControls } from "../components/SortControls";
import { useListings } from "../hooks/useListings";
import type { SortOption } from "../types";

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

function CardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="h-1 bg-muted" />
      <div className="p-6 space-y-4">
        <Skeleton className="h-5 w-1/3" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-label="Globe"
      role="img"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3C8 7 8 17 12 21M12 3C16 7 16 17 12 21M3 12h18" />
    </svg>
  );
}

const NODE_DOTS = [
  { cx: 150, cy: 250, color: "oklch(0.78 0.20 78 / 0.8)", r: 4, id: "n1" },
  { cx: 300, cy: 150, color: "oklch(0.52 0.20 145 / 0.8)", r: 5, id: "n2" },
  { cx: 450, cy: 80, color: "oklch(0.78 0.20 78 / 0.7)", r: 3, id: "n3" },
  { cx: 400, cy: 350, color: "oklch(0.52 0.20 145 / 0.7)", r: 4, id: "n4" },
  { cx: 80, cy: 180, color: "oklch(0.78 0.20 78 / 0.6)", r: 3, id: "n5" },
];

const PARTICLES = [
  { cx: 200, cy: 80, delay: 0, id: "p1" },
  { cx: 370, cy: 200, delay: 1.5, id: "p2" },
  { cx: 520, cy: 270, delay: 0.8, id: "p3" },
  { cx: 160, cy: 330, delay: 2, id: "p4" },
  { cx: 430, cy: 440, delay: 0.4, id: "p5" },
  { cx: 60, cy: 180, delay: 1.2, id: "p6" },
];

// Animated SVG decorative graphics for hero left panel
function HeroGraphics() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 600 500"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        {/* Circuit-board lines */}
        <motion.path
          d="M50 250 L150 250 L150 150 L300 150"
          stroke="oklch(0.78 0.20 78 / 0.3)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M300 150 L300 80 L450 80"
          stroke="oklch(0.52 0.20 145 / 0.3)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.path
          d="M500 350 L400 350 L400 420 L200 420"
          stroke="oklch(0.78 0.20 78 / 0.25)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
        />
        <motion.path
          d="M80 80 L80 180 L200 180 L200 280"
          stroke="oklch(0.52 0.20 145 / 0.2)"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 0.8 }}
        />

        {/* Node dots on circuit lines */}
        {NODE_DOTS.map(({ cx, cy, color, r, id }, i) => (
          <motion.circle
            key={id}
            cx={cx}
            cy={cy}
            r={r}
            fill={color}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.5 + i * 0.15 }}
          />
        ))}

        {/* Large floating circles */}
        <motion.circle
          cx="480"
          cy="100"
          r="60"
          stroke="oklch(0.78 0.20 78 / 0.15)"
          strokeWidth="1.5"
          fill="oklch(0.78 0.20 78 / 0.05)"
          animate={{ y: [0, -18, 0] }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.circle
          cx="100"
          cy="390"
          r="80"
          stroke="oklch(0.52 0.20 145 / 0.15)"
          strokeWidth="1.5"
          fill="oklch(0.52 0.20 145 / 0.05)"
          animate={{ y: [0, 14, 0] }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.circle
          cx="300"
          cy="300"
          r="40"
          stroke="oklch(0.78 0.20 78 / 0.12)"
          strokeWidth="1"
          fill="none"
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        {/* Tech hexagons */}
        <motion.polygon
          points="480,180 510,165 540,180 540,210 510,225 480,210"
          stroke="oklch(0.52 0.20 145 / 0.4)"
          strokeWidth="1.5"
          fill="oklch(0.52 0.20 145 / 0.08)"
          animate={{ rotate: [0, 360] }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{ transformOrigin: "510px 195px" }}
        />
        <motion.polygon
          points="120,120 140,108 160,120 160,144 140,156 120,144"
          stroke="oklch(0.78 0.20 78 / 0.4)"
          strokeWidth="1.5"
          fill="oklch(0.78 0.20 78 / 0.08)"
          animate={{ rotate: [0, -360] }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{ transformOrigin: "140px 132px" }}
        />

        {/* Small floating particles */}
        {PARTICLES.map(({ cx, cy, delay, id }, i) => (
          <motion.circle
            key={id}
            cx={cx}
            cy={cy}
            r="3.5"
            fill={
              i % 2 === 0
                ? "oklch(0.78 0.20 78 / 0.7)"
                : "oklch(0.62 0.18 145 / 0.7)"
            }
            animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 3 + i * 0.4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay,
            }}
          />
        ))}

        {/* Diamond shapes */}
        <motion.rect
          x="345"
          y="340"
          width="14"
          height="14"
          rx="2"
          fill="oklch(0.78 0.20 78 / 0.5)"
          animate={{ rotate: [45, 135, 45] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "352px 347px" }}
        />
        <motion.rect
          x="220"
          y="380"
          width="10"
          height="10"
          rx="1"
          fill="oklch(0.52 0.20 145 / 0.5)"
          animate={{ rotate: [45, -45, 45] }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "225px 385px" }}
        />

        {/* Arc indicators */}
        <motion.path
          d="M 480 400 m -30 0 a 30 30 0 0 1 60 0"
          stroke="oklch(0.52 0.20 145 / 0.4)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
        />
        <motion.path
          d="M 130 300 m -25 0 a 25 25 0 0 1 50 0"
          stroke="oklch(0.78 0.20 78 / 0.4)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 2.5 }}
        />
      </svg>
    </div>
  );
}

function goToAdmin() {
  window.location.href = "/admin";
}

export default function Home() {
  const [sort, setSort] = useState<SortOption>("recent");
  const { data: listings, isLoading, isError } = useListings();
  const listingsRef = useRef<HTMLElement>(null);

  const sorted = [...(listings ?? [])].sort((a, b) => {
    if (sort === "sponsored") {
      if (a.isSponsored !== b.isSponsored) return a.isSponsored ? -1 : 1;
    }
    if (sort === "premium") {
      if (a.isPremium !== b.isPremium) return a.isPremium ? -1 : 1;
    }
    return Number(b.createdAt - a.createdAt);
  });

  function scrollToListings() {
    listingsRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <Layout>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="hero-gradient relative overflow-hidden min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background grid */}
        <div className="absolute inset-0 hero-grid opacity-60" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* LEFT — Text + animated SVG graphics */}
            <div className="relative min-h-[340px]">
              <HeroGraphics />

              {/* Text content */}
              <div className="relative z-10 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4"
                    style={{
                      background: "oklch(0.78 0.20 78 / 0.20)",
                      color: "oklch(0.88 0.18 78)",
                      border: "1px solid oklch(0.78 0.20 78 / 0.35)",
                    }}
                  >
                    ⚡ Website Portfolio Business
                  </span>
                </motion.div>

                <motion.h1
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                >
                  <span className="text-gradient-hero">Discover.</span>
                  <br />
                  <span style={{ color: "oklch(0.94 0.04 100)" }}>
                    Showcase.
                  </span>
                  <br />
                  <span className="text-gradient-hero">Succeed.</span>
                </motion.h1>

                <motion.p
                  className="text-base leading-relaxed max-w-md"
                  style={{ color: "oklch(0.80 0.04 130)" }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                >
                  The premier marketplace for curated web properties — from
                  developer tools to creative platforms. Get sponsored or
                  premium placement to boost your reach.
                </motion.p>

                <motion.div
                  className="flex items-center gap-3 flex-wrap"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Button
                    size="lg"
                    className="font-bold gap-2 shadow-md transition-smooth hover:scale-105"
                    style={{
                      background: "oklch(0.78 0.20 78)",
                      color: "oklch(0.18 0.06 60)",
                    }}
                    onClick={scrollToListings}
                    data-ocid="hero-explore-btn"
                  >
                    Explore Listings
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-bold gap-2 border-white/25 transition-smooth hover:scale-105"
                    style={{
                      color: "oklch(0.94 0.04 100)",
                      background: "oklch(1 0 0 / 0.06)",
                    }}
                    data-ocid="hero-admin-btn"
                    onClick={goToAdmin}
                  >
                    Manage Sites
                  </Button>
                </motion.div>

                {/* Badge pills */}
                <motion.div
                  className="flex items-center gap-2 pt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.55 }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold pulse-glow"
                    style={{
                      background: "oklch(0.78 0.20 78)",
                      color: "oklch(0.18 0.06 60)",
                    }}
                  >
                    ⚡ Sponsored slots
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold pulse-glow"
                    style={{
                      background: "oklch(0.52 0.20 145)",
                      color: "oklch(0.99 0.005 0)",
                      animationDelay: "0.5s",
                    }}
                  >
                    ★ Premium badges
                  </span>
                </motion.div>
              </div>
            </div>

            {/* RIGHT — Looping tech showcase video */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div
                className="rounded-2xl overflow-hidden shadow-2xl relative"
                style={{
                  border: "2px solid oklch(0.52 0.20 145 / 0.4)",
                  boxShadow:
                    "0 0 40px oklch(0.52 0.20 145 / 0.25), 0 20px 60px rgba(0,0,0,0.4)",
                }}
              >
                {/* Green/yellow gradient corner accent */}
                <div className="absolute top-0 left-0 right-0 h-1 gradient-green-yellow z-10" />

                <div className="aspect-video w-full bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/HkdAHXoRtos?autoplay=1&mute=1&loop=1&playlist=HkdAHXoRtos&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0"
                    title="Tech showcase looping video"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-none"
                  />
                </div>

                {/* Overlay label */}
                <div
                  className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-sm"
                  style={{
                    background: "oklch(0 0 0 / 0.55)",
                    color: "oklch(0.78 0.20 78)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse inline-block" />
                  Live Portfolio
                </div>
              </div>

              {/* Floating stat cards */}
              <motion.div
                className="absolute -top-4 -right-4 px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm floating-animation"
                style={{
                  background: "oklch(0.78 0.20 78)",
                  color: "oklch(0.18 0.06 60)",
                  boxShadow: "0 4px 20px oklch(0.78 0.20 78 / 0.5)",
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                ⚡ Sponsored
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm"
                style={{
                  background: "oklch(0.52 0.20 145)",
                  color: "oklch(0.99 0.005 0)",
                  boxShadow: "0 4px 20px oklch(0.52 0.20 145 / 0.5)",
                }}
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                ★ Premium Listed
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave separator */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            className="w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
            role="presentation"
          >
            <path
              d="M0 48 L0 24 Q360 0 720 24 Q1080 48 1440 24 L1440 48 Z"
              fill="oklch(var(--background))"
            />
          </svg>
        </div>
      </section>

      {/* ── Listings ─────────────────────────────────────────────────────── */}
      <section
        ref={listingsRef}
        className="bg-background py-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="font-display text-2xl font-bold text-foreground mb-1">
              Featured Listings
            </h2>
            <p className="text-muted-foreground text-sm">
              Browse all web properties in our portfolio.
            </p>
          </motion.div>

          <SortControls
            sort={sort}
            onSortChange={setSort}
            count={sorted.length}
            isLoading={isLoading}
          />

          {isError && (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="error-state"
            >
              <p className="text-lg font-medium">Unable to load listings.</p>
              <p className="text-sm mt-1">Please try again later.</p>
            </div>
          )}

          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SKELETON_KEYS.map((key) => (
                <CardSkeleton key={key} />
              ))}
            </div>
          )}

          {!isLoading && !isError && sorted.length === 0 && (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="empty-state"
            >
              <GlobeIcon className="w-10 h-10 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">No listings yet</p>
              <p className="text-sm mt-1">
                Add your first website from the admin panel.
              </p>
            </div>
          )}

          {!isLoading && !isError && sorted.length > 0 && (
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sorted.map((listing, index) => (
                  <ListingCard
                    key={String(listing.id)}
                    listing={listing}
                    index={index}
                  />
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* ── Monetize CTA ─────────────────────────────────────────────────── */}
      <section className="bg-muted/40 border-t border-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden relative"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.14 0.05 145), oklch(0.22 0.08 145) 60%, oklch(0.20 0.07 130))",
            }}
          >
            <div
              className="absolute inset-0 hero-grid opacity-40"
              aria-hidden="true"
            />
            <div className="relative z-10 p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8">
              <div className="text-center sm:text-left">
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold mb-3"
                  style={{ color: "oklch(0.94 0.04 100)" }}
                >
                  Boost Your Listing Visibility
                </h2>
                <p
                  className="text-sm leading-relaxed max-w-sm"
                  style={{ color: "oklch(0.78 0.04 130)" }}
                >
                  Upgrade to a Sponsored or Premium slot and get your site in
                  front of more visitors. Stand out with golden and green
                  highlights.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold shadow-lg pulse-glow"
                    style={{
                      background: "oklch(0.78 0.20 78)",
                      color: "oklch(0.18 0.06 60)",
                      boxShadow: "0 0 20px oklch(0.78 0.20 78 / 0.5)",
                    }}
                  >
                    ⚡ Sponsored
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold shadow-lg pulse-glow"
                    style={{
                      background: "oklch(0.52 0.20 145)",
                      color: "oklch(0.99 0.005 0)",
                      boxShadow: "0 0 20px oklch(0.52 0.20 145 / 0.5)",
                      animationDelay: "0.5s",
                    }}
                  >
                    ★ Premium
                  </span>
                </div>
                <Button
                  size="lg"
                  className="font-bold px-8 hover:scale-105 transition-smooth"
                  style={{
                    background: "oklch(0.78 0.20 78)",
                    color: "oklch(0.18 0.06 60)",
                  }}
                  onClick={goToAdmin}
                  data-ocid="cta-manage-btn"
                >
                  Manage Listings
                </Button>
              </div>
            </div>

            {/* Decorative circles */}
            <div
              className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10"
              style={{
                background: "oklch(0.78 0.20 78)",
                transform: "translate(30%, -30%)",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10"
              style={{
                background: "oklch(0.52 0.20 145)",
                transform: "translate(-20%, 30%)",
              }}
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

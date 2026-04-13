import { u as useInternetIdentity, a as useRouterState, j as jsxRuntimeExports, L as Link, r as reactExports, S as Skeleton } from "./index-C8cTzeEu.js";
import { c as createLucideIcon, Z as Zap, B as Button, L as LayoutDashboard, m as motion, E as ExternalLink, S as Star, u as useListings, A as AnimatePresence } from "./useListings-C3jJFIUH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function Layout({ children }) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const routerState = useRouterState();
  const isAuthenticated = loginStatus === "success" && !!identity;
  const currentPath = routerState.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "header-gradient border-b border-primary/30 shadow-md sticky top-0 z-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/",
          className: "flex items-center gap-2.5 group",
          "data-ocid": "nav-brand",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg gradient-green-yellow flex items-center justify-center shadow-sm glow-green", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-display text-lg font-bold tracking-tight",
                style: { color: "oklch(0.90 0.10 78)" },
                children: "Website Portfolio"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase",
                style: {
                  background: "oklch(0.78 0.20 78 / 0.25)",
                  color: "oklch(0.88 0.18 78)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-2.5 h-2.5" }),
                  "Pro"
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", "data-ocid": "nav-admin-link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: currentPath === "/admin" ? "default" : "ghost",
            size: "sm",
            className: "gap-2 text-white hover:text-white hover:bg-white/10 border border-white/20",
            style: currentPath === "/admin" ? {
              background: "oklch(0.78 0.20 78)",
              color: "oklch(0.18 0.06 60)",
              border: "none"
            } : {},
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Manage" })
            ]
          }
        ) }),
        isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => clear(),
            className: "gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white",
            "data-ocid": "nav-logout-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Sign Out" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: () => login(),
            className: "gap-2 font-bold",
            style: {
              background: "oklch(0.78 0.20 78)",
              color: "oklch(0.18 0.06 60)"
            },
            "data-ocid": "nav-login-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sign In" })
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded gradient-green-yellow flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3.5 h-3.5 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Website Portfolio" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground text-center", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ".",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "underline underline-offset-2 hover:text-foreground transition-colors duration-200",
            children: "Built with love using caffeine.ai"
          }
        )
      ] })
    ] }) }) })
  ] });
}
function SponsoredBadge({ id }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm pulse-glow",
      style: {
        background: "oklch(0.78 0.20 78)",
        color: "oklch(0.18 0.06 60)",
        boxShadow: "0 0 10px oklch(0.78 0.20 78 / 0.5)"
      },
      "data-ocid": `badge-sponsored-${id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3 fill-current" }),
        "Sponsored"
      ]
    }
  );
}
function PremiumBadge({ id }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm pulse-glow",
      style: {
        background: "oklch(0.52 0.20 145)",
        color: "oklch(0.99 0.005 0)",
        boxShadow: "0 0 10px oklch(0.52 0.20 145 / 0.5)",
        animationDelay: "0.5s"
      },
      "data-ocid": `badge-premium-${id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-current" }),
        "Premium"
      ]
    }
  );
}
function ListingCard({ listing, index }) {
  const hasBadge = listing.isSponsored || listing.isPremium;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 32 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.5,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1]
      },
      whileHover: { scale: 1.015 },
      className: "relative group",
      "data-ocid": `listing-card-${listing.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-xl h-full flex flex-col gap-0 overflow-hidden relative", children: [
        listing.isSponsored && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-1 w-full flex-shrink-0",
            style: {
              background: "linear-gradient(90deg, oklch(0.78 0.20 78), oklch(0.88 0.20 80))"
            }
          }
        ),
        !listing.isSponsored && listing.isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-1 w-full flex-shrink-0",
            style: {
              background: "linear-gradient(90deg, oklch(0.52 0.20 145), oklch(0.62 0.18 145))"
            }
          }
        ),
        !listing.isSponsored && !listing.isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full flex-shrink-0 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 p-6 flex-1", children: [
          hasBadge && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap min-h-[28px]", children: [
            listing.isSponsored && /* @__PURE__ */ jsxRuntimeExports.jsx(SponsoredBadge, { id: listing.id }),
            listing.isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx(PremiumBadge, { id: listing.id })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground leading-snug", children: listing.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed line-clamp-2", children: listing.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: listing.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center gap-1.5 text-sm font-bold transition-all duration-200 group/link w-fit mt-auto",
              style: { color: "oklch(0.45 0.18 145)" },
              "data-ocid": `visit-link-${listing.id}`,
              children: [
                "Visit Site",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" })
              ]
            }
          )
        ] }),
        listing.isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full",
            style: { background: "oklch(0.52 0.20 145)" }
          }
        ),
        listing.isSponsored && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full",
            style: { background: "oklch(0.78 0.20 78)" }
          }
        )
      ] })
    }
  );
}
const SORT_OPTIONS = [
  {
    value: "recent",
    label: "Recently Added",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" })
  },
  {
    value: "sponsored",
    label: "Sponsored First",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" })
  },
  {
    value: "premium",
    label: "Premium First",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5" })
  }
];
const ACTIVE_STYLES = {
  recent: {
    background: "oklch(0.52 0.20 145)",
    color: "oklch(0.99 0.005 0)",
    boxShadow: "0 1px 4px oklch(0.52 0.20 145 / 0.4)"
  },
  sponsored: {
    background: "oklch(0.78 0.20 78)",
    color: "oklch(0.18 0.06 60)",
    boxShadow: "0 1px 4px oklch(0.78 0.20 78 / 0.4)"
  },
  premium: {
    background: "oklch(0.45 0.18 145)",
    color: "oklch(0.99 0.005 0)",
    boxShadow: "0 1px 4px oklch(0.45 0.18 145 / 0.4)"
  }
};
function SortControls({
  sort,
  onSortChange,
  count,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between gap-4 mb-8 flex-wrap",
      "data-ocid": "sort-controls",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SlidersHorizontal,
            {
              className: "w-4 h-4",
              style: { color: "oklch(0.52 0.20 145)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: isLoading ? "Loading..." : `${count} listing${count !== 1 ? "s" : ""}` })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border", children: SORT_OPTIONS.map(({ value, label, icon }) => {
          const isActive = sort === value;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => onSortChange(value),
              className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              style: isActive ? ACTIVE_STYLES[value] : { color: "oklch(var(--muted-foreground))" },
              "aria-pressed": isActive,
              "data-ocid": `sort-btn-${value}`,
              children: [
                icon,
                label
              ]
            },
            value
          );
        }) })
      ]
    }
  );
}
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];
function CardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-2/3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" })
    ] })
  ] });
}
function GlobeIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className,
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 1.5,
      "aria-label": "Globe",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3C8 7 8 17 12 21M12 3C16 7 16 17 12 21M3 12h18" })
      ]
    }
  );
}
const NODE_DOTS = [
  { cx: 150, cy: 250, color: "oklch(0.78 0.20 78 / 0.8)", r: 4, id: "n1" },
  { cx: 300, cy: 150, color: "oklch(0.52 0.20 145 / 0.8)", r: 5, id: "n2" },
  { cx: 450, cy: 80, color: "oklch(0.78 0.20 78 / 0.7)", r: 3, id: "n3" },
  { cx: 400, cy: 350, color: "oklch(0.52 0.20 145 / 0.7)", r: 4, id: "n4" },
  { cx: 80, cy: 180, color: "oklch(0.78 0.20 78 / 0.6)", r: 3, id: "n5" }
];
const PARTICLES = [
  { cx: 200, cy: 80, delay: 0, id: "p1" },
  { cx: 370, cy: 200, delay: 1.5, id: "p2" },
  { cx: 520, cy: 270, delay: 0.8, id: "p3" },
  { cx: 160, cy: 330, delay: 2, id: "p4" },
  { cx: 430, cy: 440, delay: 0.4, id: "p5" },
  { cx: 60, cy: 180, delay: 1.2, id: "p6" }
];
function HeroGraphics() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "absolute inset-0 overflow-hidden pointer-events-none select-none",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "svg",
        {
          className: "absolute inset-0 w-full h-full",
          viewBox: "0 0 600 500",
          preserveAspectRatio: "xMidYMid slice",
          fill: "none",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: "M50 250 L150 250 L150 150 L300 150",
                stroke: "oklch(0.78 0.20 78 / 0.3)",
                strokeWidth: "1.5",
                strokeDasharray: "6 4",
                initial: { pathLength: 0, opacity: 0 },
                animate: { pathLength: 1, opacity: 1 },
                transition: { duration: 2, ease: "easeInOut" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: "M300 150 L300 80 L450 80",
                stroke: "oklch(0.52 0.20 145 / 0.3)",
                strokeWidth: "1.5",
                strokeDasharray: "6 4",
                initial: { pathLength: 0, opacity: 0 },
                animate: { pathLength: 1, opacity: 1 },
                transition: { duration: 2, delay: 0.5, ease: "easeInOut" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: "M500 350 L400 350 L400 420 L200 420",
                stroke: "oklch(0.78 0.20 78 / 0.25)",
                strokeWidth: "1.5",
                strokeDasharray: "6 4",
                initial: { pathLength: 0, opacity: 0 },
                animate: { pathLength: 1, opacity: 1 },
                transition: { duration: 2, delay: 1, ease: "easeInOut" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: "M80 80 L80 180 L200 180 L200 280",
                stroke: "oklch(0.52 0.20 145 / 0.2)",
                strokeWidth: "1",
                strokeDasharray: "4 4",
                initial: { pathLength: 0, opacity: 0 },
                animate: { pathLength: 1, opacity: 1 },
                transition: { duration: 2.5, delay: 0.8 }
              }
            ),
            NODE_DOTS.map(({ cx, cy, color, r, id }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx,
                cy,
                r,
                fill: color,
                initial: { scale: 0, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                transition: { duration: 0.4, delay: 1.5 + i * 0.15 }
              },
              id
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx: "480",
                cy: "100",
                r: "60",
                stroke: "oklch(0.78 0.20 78 / 0.15)",
                strokeWidth: "1.5",
                fill: "oklch(0.78 0.20 78 / 0.05)",
                animate: { y: [0, -18, 0] },
                transition: {
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx: "100",
                cy: "390",
                r: "80",
                stroke: "oklch(0.52 0.20 145 / 0.15)",
                strokeWidth: "1.5",
                fill: "oklch(0.52 0.20 145 / 0.05)",
                animate: { y: [0, 14, 0] },
                transition: {
                  duration: 7,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx: "300",
                cy: "300",
                r: "40",
                stroke: "oklch(0.78 0.20 78 / 0.12)",
                strokeWidth: "1",
                fill: "none",
                animate: { scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] },
                transition: {
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.polygon,
              {
                points: "480,180 510,165 540,180 540,210 510,225 480,210",
                stroke: "oklch(0.52 0.20 145 / 0.4)",
                strokeWidth: "1.5",
                fill: "oklch(0.52 0.20 145 / 0.08)",
                animate: { rotate: [0, 360] },
                transition: {
                  duration: 20,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear"
                },
                style: { transformOrigin: "510px 195px" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.polygon,
              {
                points: "120,120 140,108 160,120 160,144 140,156 120,144",
                stroke: "oklch(0.78 0.20 78 / 0.4)",
                strokeWidth: "1.5",
                fill: "oklch(0.78 0.20 78 / 0.08)",
                animate: { rotate: [0, -360] },
                transition: {
                  duration: 18,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear"
                },
                style: { transformOrigin: "140px 132px" }
              }
            ),
            PARTICLES.map(({ cx, cy, delay, id }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx,
                cy,
                r: "3.5",
                fill: i % 2 === 0 ? "oklch(0.78 0.20 78 / 0.7)" : "oklch(0.62 0.18 145 / 0.7)",
                animate: { y: [0, -10, 0], opacity: [0.4, 1, 0.4] },
                transition: {
                  duration: 3 + i * 0.4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay
                }
              },
              id
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.rect,
              {
                x: "345",
                y: "340",
                width: "14",
                height: "14",
                rx: "2",
                fill: "oklch(0.78 0.20 78 / 0.5)",
                animate: { rotate: [45, 135, 45] },
                transition: {
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut"
                },
                style: { transformOrigin: "352px 347px" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.rect,
              {
                x: "220",
                y: "380",
                width: "10",
                height: "10",
                rx: "1",
                fill: "oklch(0.52 0.20 145 / 0.5)",
                animate: { rotate: [45, -45, 45] },
                transition: {
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut"
                },
                style: { transformOrigin: "225px 385px" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: "M 480 400 m -30 0 a 30 30 0 0 1 60 0",
                stroke: "oklch(0.52 0.20 145 / 0.4)",
                strokeWidth: "2.5",
                fill: "none",
                strokeLinecap: "round",
                initial: { pathLength: 0 },
                animate: { pathLength: 1 },
                transition: { duration: 1.5, delay: 2 }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: "M 130 300 m -25 0 a 25 25 0 0 1 50 0",
                stroke: "oklch(0.78 0.20 78 / 0.4)",
                strokeWidth: "2.5",
                fill: "none",
                strokeLinecap: "round",
                initial: { pathLength: 0 },
                animate: { pathLength: 1 },
                transition: { duration: 1.5, delay: 2.5 }
              }
            )
          ]
        }
      )
    }
  );
}
function goToAdmin() {
  window.location.href = "/admin";
}
function Home() {
  const [sort, setSort] = reactExports.useState("recent");
  const { data: listings, isLoading, isError } = useListings();
  const listingsRef = reactExports.useRef(null);
  const sorted = [...listings ?? []].sort((a, b) => {
    if (sort === "sponsored") {
      if (a.isSponsored !== b.isSponsored) return a.isSponsored ? -1 : 1;
    }
    if (sort === "premium") {
      if (a.isPremium !== b.isPremium) return a.isPremium ? -1 : 1;
    }
    return Number(b.createdAt - a.createdAt);
  });
  function scrollToListings() {
    var _a;
    (_a = listingsRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hero-gradient relative overflow-hidden min-h-[540px] lg:min-h-[600px] flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 hero-grid opacity-60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-[340px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HeroGraphics, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: -12 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4",
                    style: {
                      background: "oklch(0.78 0.20 78 / 0.20)",
                      color: "oklch(0.88 0.18 78)",
                      border: "1px solid oklch(0.78 0.20 78 / 0.35)"
                    },
                    children: "⚡ Website Portfolio Business"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                className: "font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight",
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.65, delay: 0.1 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-hero", children: "Discover." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.94 0.04 100)" }, children: "Showcase." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-hero", children: "Succeed." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                className: "text-base leading-relaxed max-w-md",
                style: { color: "oklch(0.80 0.04 130)" },
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.25 },
                children: "The premier marketplace for curated web properties — from developer tools to creative platforms. Get sponsored or premium placement to boost your reach."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "flex items-center gap-3 flex-wrap",
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.4 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      className: "font-bold gap-2 shadow-md transition-smooth hover:scale-105",
                      style: {
                        background: "oklch(0.78 0.20 78)",
                        color: "oklch(0.18 0.06 60)"
                      },
                      onClick: scrollToListings,
                      "data-ocid": "hero-explore-btn",
                      children: "Explore Listings"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      className: "font-bold gap-2 border-white/25 transition-smooth hover:scale-105",
                      style: {
                        color: "oklch(0.94 0.04 100)",
                        background: "oklch(1 0 0 / 0.06)"
                      },
                      "data-ocid": "hero-admin-btn",
                      onClick: goToAdmin,
                      children: "Manage Sites"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "flex items-center gap-2 pt-2",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.6, delay: 0.55 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold pulse-glow",
                      style: {
                        background: "oklch(0.78 0.20 78)",
                        color: "oklch(0.18 0.06 60)"
                      },
                      children: "⚡ Sponsored slots"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold pulse-glow",
                      style: {
                        background: "oklch(0.52 0.20 145)",
                        color: "oklch(0.99 0.005 0)",
                        animationDelay: "0.5s"
                      },
                      children: "★ Premium badges"
                    }
                  )
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative",
            initial: { opacity: 0, x: 40 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.7, delay: 0.3 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-2xl overflow-hidden shadow-2xl relative",
                  style: {
                    border: "2px solid oklch(0.52 0.20 145 / 0.4)",
                    boxShadow: "0 0 40px oklch(0.52 0.20 145 / 0.25), 0 20px 60px rgba(0,0,0,0.4)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-1 gradient-green-yellow z-10" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video w-full bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "iframe",
                      {
                        src: "https://www.youtube.com/embed/HkdAHXoRtos?autoplay=1&mute=1&loop=1&playlist=HkdAHXoRtos&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0",
                        title: "Tech showcase looping video",
                        allow: "autoplay; encrypted-media; picture-in-picture",
                        allowFullScreen: true,
                        className: "w-full h-full border-none"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-sm",
                        style: {
                          background: "oklch(0 0 0 / 0.55)",
                          color: "oklch(0.78 0.20 78)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-current animate-pulse inline-block" }),
                          "Live Portfolio"
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute -top-4 -right-4 px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm floating-animation",
                  style: {
                    background: "oklch(0.78 0.20 78)",
                    color: "oklch(0.18 0.06 60)",
                    boxShadow: "0 4px 20px oklch(0.78 0.20 78 / 0.5)"
                  },
                  animate: { y: [0, -10, 0] },
                  transition: {
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  children: "⚡ Sponsored"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm",
                  style: {
                    background: "oklch(0.52 0.20 145)",
                    color: "oklch(0.99 0.005 0)",
                    boxShadow: "0 4px 20px oklch(0.52 0.20 145 / 0.5)"
                  },
                  animate: { y: [0, 10, 0] },
                  transition: {
                    duration: 5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 1
                  },
                  children: "★ Premium Listed"
                }
              )
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "svg",
        {
          viewBox: "0 0 1440 48",
          fill: "none",
          className: "w-full",
          preserveAspectRatio: "none",
          "aria-hidden": "true",
          role: "presentation",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M0 48 L0 24 Q360 0 720 24 Q1080 48 1440 24 L1440 48 Z",
              fill: "oklch(var(--background))"
            }
          )
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: listingsRef,
        className: "bg-background py-12 px-4 sm:px-6 lg:px-8",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-1", children: "Featured Listings" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Browse all web properties in our portfolio." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SortControls,
            {
              sort,
              onSortChange: setSort,
              count: sorted.length,
              isLoading
            }
          ),
          isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 text-muted-foreground",
              "data-ocid": "error-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-medium", children: "Unable to load listings." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Please try again later." })
              ]
            }
          ),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: SKELETON_KEYS.map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(CardSkeleton, {}, key)) }),
          !isLoading && !isError && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-20 text-muted-foreground",
              "data-ocid": "empty-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GlobeIcon, { className: "w-10 h-10 mx-auto mb-4 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-medium", children: "No listings yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Add your first website from the admin panel." })
              ]
            }
          ),
          !isLoading && !isError && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: sorted.map((listing, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ListingCard,
            {
              listing,
              index
            },
            String(listing.id)
          )) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-t border-border py-16 px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        className: "rounded-2xl overflow-hidden relative",
        style: {
          background: "linear-gradient(135deg, oklch(0.14 0.05 145), oklch(0.22 0.08 145) 60%, oklch(0.20 0.07 130))"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 hero-grid opacity-40",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center sm:text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "font-display text-2xl sm:text-3xl font-bold mb-3",
                  style: { color: "oklch(0.94 0.04 100)" },
                  children: "Boost Your Listing Visibility"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm leading-relaxed max-w-sm",
                  style: { color: "oklch(0.78 0.04 130)" },
                  children: "Upgrade to a Sponsored or Premium slot and get your site in front of more visitors. Stand out with golden and green highlights."
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold shadow-lg pulse-glow",
                    style: {
                      background: "oklch(0.78 0.20 78)",
                      color: "oklch(0.18 0.06 60)",
                      boxShadow: "0 0 20px oklch(0.78 0.20 78 / 0.5)"
                    },
                    children: "⚡ Sponsored"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold shadow-lg pulse-glow",
                    style: {
                      background: "oklch(0.52 0.20 145)",
                      color: "oklch(0.99 0.005 0)",
                      boxShadow: "0 0 20px oklch(0.52 0.20 145 / 0.5)",
                      animationDelay: "0.5s"
                    },
                    children: "★ Premium"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  className: "font-bold px-8 hover:scale-105 transition-smooth",
                  style: {
                    background: "oklch(0.78 0.20 78)",
                    color: "oklch(0.18 0.06 60)"
                  },
                  onClick: goToAdmin,
                  "data-ocid": "cta-manage-btn",
                  children: "Manage Listings"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 right-0 w-48 h-48 rounded-full opacity-10",
              style: {
                background: "oklch(0.78 0.20 78)",
                transform: "translate(30%, -30%)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10",
              style: {
                background: "oklch(0.52 0.20 145)",
                transform: "translate(-20%, 30%)"
              },
              "aria-hidden": "true"
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  Home as default
};

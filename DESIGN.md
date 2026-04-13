# Design Brief

**Tone & Purpose:** Vibrant, growth-focused website portfolio platform. Green (primary) + yellow (accent) palette signals energy, opportunity, and monetization. Looping hero video + animated graphics create dynamic first impression.

**Differentiation:** Green & yellow monetization system — yellow badges for sponsored (premium opportunity), green badges for premium (verified/trusted). Hero splits content (left: animated graphics) + video (right: looping preview). Cards lift on hover with smooth physics. Figtree + Satoshi fonts for modern, geometric energy.

---

## Color Palette

| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|------------|-----------|---------|
| Primary | 0.55 0.18 130 | 0.72 0.16 130 | Vibrant green — growth, trust, professionalism |
| Secondary | 0.48 0.14 140 | 0.65 0.14 140 | Deep green — premium designation badges |
| Accent | 0.75 0.18 80 | 0.78 0.15 80 | Golden yellow — sponsored badges, CTAs, highlights |
| Background | 0.97 0.01 130 | 0.12 0.02 130 | Soft mint-white / dark neutral base |
| Card | 0.99 0.00 0 | 0.18 0.03 130 | White/dark card surfaces |
| Muted | 0.92 0.02 130 | 0.28 0.04 130 | Secondary UI, disabled states |

---

## Typography

| Role | Font | Weight | Scale |
|------|------|--------|-------|
| Display | Figtree | 400–700 | 32px (h1), 24px (h2), 20px (h3) |
| Body | Satoshi | 400–600 | 16px (body), 14px (small), 12px (xs) |
| Mono | JetBrains Mono | 400–500 | 14px (code, admin tables) |

---

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| Header | primary (green) | none | Sticky, white text, elevated above hero |
| Hero Section | gradient (green→yellow) | rounded border | Left: animated icons (floating); Right: looping video (16:9) |
| Listing Grid | background (mint) | none | 3 col desktop, 2 tablet, 1 mobile; cards lift on hover |
| Listing Card | card | 1px border | Yellow badge (top-right: sponsored), green badge (premium); shadow-lg on hover |
| Admin Panel | background | none | Same card + badge system as homepage |
| Footer | background | border-t | Minimal, centered, green accent link |

---

## Animation & Motion

- **Cards**: hover → translate-y(-4px) + shadow-lg + smooth transition
- **Floating graphics** (hero left): float 6s ease-in-out infinite (±20px vertical)
- **Pulsing badges**: pulse-glow 2s ease-in-out infinite (opacity + scale)
- **Entrance**: slide-up 0.6s ease-out for cards on load
- **Video loop**: auto-play, muted, looping in hero right zone
- **Transition default**: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)

---

## Utilities & Effects

- `.floating-animation` — smoothly bobs elements up/down
- `.pulse-glow` — soft pulsing with scale effect (badges, highlights)
- `.gradient-green-yellow` — primary-to-accent linear gradient (135deg)
- `.hero-grid` — subtle gradient background + border for hero container
- `.card-elevated` — lifts on hover with shadow enhancement
- `.badge-accent` — yellow sponsored badges (px-3 py-1.5, font-bold, rounded-full)
- `.badge-secondary` — green premium badges (same structure)
- Box shadow hierarchy: xs, md, lg, elevated, glow (20px yellow blur for accents)

---

## Anti-Patterns to Avoid

- Do NOT use stationary video or silent autoplay without user control
- Do NOT overload hero with competing animations; keep graphics subtle
- Do NOT mix accent colors; yellow = sponsored, green = premium only
- Do NOT use rounded-full for cards; use rounded-lg (12px)
- Do NOT layer shadows; use shadow-lg max for card hover, shadow-glow only for badges
- All colors must be OKLCH token-based; no hex/rgb literals

---

## Constraint & Signature Detail

**Design Constraint:** Sponsored (yellow) vs Premium (green) badges must be instantly visually distinct. Pulsing animation on badges to draw attention without distraction.

**Signature Detail:** Hero video + animated graphics split layout creates dynamic first impression. Cards animate upward on hover with physics-inspired smoothness. Green/yellow monetization system is the platform's visual identity — consistent, bold, unmistakable.


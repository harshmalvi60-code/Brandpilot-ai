# BrandPilot AI

> Your AI co-founder for ecommerce growth. Drop a store URL, get a 14-section growth playbook.

A **Yuvaan Technologies** product.

---

## What's in this build

A full premium frontend with mock AI-generated ecommerce insights — production-ready Next.js 14 (App Router) + Tailwind + Framer Motion + TypeScript.

**4 routes:**

| Route | What it does |
|---|---|
| `/` | Landing page — hero with URL analyzer, features, pricing, testimonials |
| `/scan` | Animated 12-stage scan loader → teaser preview with paywall CTA |
| `/unlock` | Payment screen (modular Razorpay-link wiring) |
| `/dashboard` | Full SaaS dashboard with 15 sections of AI insights |

**Tech:** Next.js 14.2 (App Router), React 18, Tailwind CSS 3.4, Framer Motion 11, Lucide icons, TypeScript.

---

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build
npm start       # serve production build
```

---

## Deploy to Vercel

```bash
git init && git add . && git commit -m "Initial BrandPilot AI build"
# Then on vercel.com → Add New Project → Import this repo → Deploy
```

Vercel auto-detects Next.js. No env vars needed for the frontend-only build.

---

## Wiring Razorpay (when you're ready)

Everything is modular. Three steps:

**1. Drop your Razorpay payment link URLs into `lib/brand.ts`:**

```ts
export const PRICING = {
  starter: {
    ...
    razorpayLink: "https://razorpay.me/@yourhandle/1499",  // ← paste here
  },
  pro:   { ..., razorpayLink: "https://razorpay.me/@yourhandle/2999" },
  agency:{ ..., razorpayLink: "https://razorpay.me/@yourhandle/9999" },
};
```

**2. In `app/unlock/page.tsx`, swap the demo `setTimeout` for a real redirect:**

```ts
function handlePay() {
  setProcessing(true);
  // Before (demo):
  // setTimeout(() => router.push(`/dashboard?url=...&unlocked=1`), 1400);

  // After (production):
  window.location.href = PRICING[tier].razorpayLink;
}
```

**3. In the Razorpay dashboard, set each payment link's `redirect_url` to:**

```
https://YOUR-DOMAIN.com/dashboard?url=ENCODED_URL&unlocked=1
```

That's it. The dashboard already reads the `url` param.

---

## Wiring real AI later

The dashboard reads from `lib/mockData.ts` → `getMockAnalysis(url)`.
The shape of the returned object is the contract. Replace this one function with an API call that returns the same shape, and **no dashboard code needs to change**.

The full TypeScript shape is exported as `AnalysisPayload` from `lib/mockData.ts`.

---

## Customization map

| To change | Edit |
|---|---|
| Product name / tagline | `lib/brand.ts` → `BRAND` |
| Pricing & Razorpay links | `lib/brand.ts` → `PRICING` |
| The mock AI output | `lib/mockData.ts` |
| Color palette / shadows | `tailwind.config.ts` + `app/globals.css` |
| Body font (Manrope stand-in for Glacial Indifference) | `app/layout.tsx` |
| Brand mark / logo SVG | `components/landing/Logo.tsx` |

---

## Replacing Manrope with real Glacial Indifference

When you have the font files (`.woff2`):

1. Drop them in `public/fonts/` (e.g. `GlacialIndifference-Regular.woff2`, `-Bold.woff2`)
2. In `app/layout.tsx`, replace the Manrope import with:

```ts
import localFont from "next/font/local";

const glacial = localFont({
  src: [
    { path: "../public/fonts/GlacialIndifference-Regular.woff2", weight: "400" },
    { path: "../public/fonts/GlacialIndifference-Bold.woff2", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});
```

3. Use `glacial.variable` instead of `manrope.variable` in the `<html>` className.

---

## File structure

```
brandpilot-ai/
├── app/
│   ├── layout.tsx              # Fonts + metadata
│   ├── page.tsx                # Landing
│   ├── globals.css             # Design system
│   ├── scan/page.tsx           # Scan + teaser
│   ├── unlock/page.tsx         # Payment
│   └── dashboard/page.tsx      # Dashboard
├── components/
│   ├── landing/                # Nav, Hero, Features, Pricing, etc.
│   ├── scan/                   # ScanAnimation, TeaserPreview
│   └── dashboard/
│       ├── DashboardShell.tsx  # Sidebar + content area
│       └── sections/           # 15 dashboard sections
├── lib/
│   ├── brand.ts                # Brand + pricing constants
│   ├── mockData.ts             # The full mock AI payload
│   └── utils.ts                # cn() helper
└── ...config files
```

---

## Notes

- Build is fully static (every route prerenders). No server-side AI calls yet.
- Mobile responsive throughout (sidebar collapses to horizontal scroll).
- Total client JS for the dashboard: ~150 kB (production-grade for a SaaS dashboard of this depth).
- The Vercel deploy will show a `next@14.2.5` security advisory. Bump to `14.2.30+` with `npm install next@^14.2.30` whenever you do a deps refresh — no code changes needed.

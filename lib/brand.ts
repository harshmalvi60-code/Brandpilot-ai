// Single source of truth for the brand. Renaming the product later = edit this file.

export const BRAND = {
  name: "BrandPilot",
  suffix: "AI",
  full: "BrandPilot AI",
  tagline: "Your AI co-founder for ecommerce growth.",
  description:
    "Drop your store URL. We analyze your brand, positioning, conversion, ads, and growth — and hand you a playbook your competitors don't have.",
  parent: "Yuvaan Technologies",
} as const;

export const PRICING = {
  // Mock pricing — wire to your Razorpay payment links here.
  starter: {
    name: "Starter Report",
    priceINR: 1499,
    priceUSD: 19,
    description: "One-time full AI growth report for a single store.",
    razorpayLink: "https://razorpay.me/your-link-here", // ← replace
    features: [
      "Full brand & conversion audit",
      "Brand voice + 12 ad angles",
      "10 viral reel scripts",
      "Upsell, bundle & offer playbook",
      "Email/SMS flow blueprints",
      "30-day growth roadmap",
    ],
  },
  pro: {
    name: "Pro Monthly",
    priceINR: 2999,
    priceUSD: 39,
    description: "Re-scan anytime, monitor competitors, weekly insights.",
    razorpayLink: "https://razorpay.me/your-link-here", // ← replace
    features: [
      "Everything in Starter",
      "Unlimited rescans",
      "3 competitor brands tracked",
      "Weekly opportunity feed",
      "AI-generated A/B test ideas",
      "Slack/email digest",
    ],
  },
  agency: {
    name: "Agency",
    priceINR: 9999,
    priceUSD: 129,
    description: "For agencies running 10+ D2C accounts.",
    razorpayLink: "https://razorpay.me/your-link-here", // ← replace
    features: [
      "Everything in Pro",
      "10 brands included",
      "White-label PDF exports",
      "Client-shareable dashboards",
      "Priority Slack support",
      "Custom benchmarks",
    ],
  },
} as const;

// Multi-color section identities used across the dashboard
export const SECTION_COLORS = {
  overview: { name: "indigo", hex: "#4F46E5", soft: "#EEF0FF" },
  audit: { name: "violet", hex: "#8B5CF6", soft: "#F4EEFF" },
  positioning: { name: "rose", hex: "#EC4899", soft: "#FFEBF4" },
  voice: { name: "cyan", hex: "#06B6D4", soft: "#E0F8FB" },
  ads: { name: "amber", hex: "#F59E0B", soft: "#FFF6E5" },
  content: { name: "rose", hex: "#EC4899", soft: "#FFEBF4" },
  offers: { name: "emerald", hex: "#10B981", soft: "#E6FBF3" },
  upsell: { name: "violet", hex: "#8B5CF6", soft: "#F4EEFF" },
  flows: { name: "cyan", hex: "#06B6D4", soft: "#E0F8FB" },
  landing: { name: "indigo", hex: "#4F46E5", soft: "#EEF0FF" },
  trust: { name: "emerald", hex: "#10B981", soft: "#E6FBF3" },
  retention: { name: "amber", hex: "#F59E0B", soft: "#FFF6E5" },
  roadmap: { name: "indigo", hex: "#4F46E5", soft: "#EEF0FF" },
} as const;

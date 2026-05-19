import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrandPilot AI — AI Growth Co-Founder for Ecommerce Brands",
  description:
    "Drop your store URL. Get an AI-powered teardown of your brand, positioning, conversion, ads, and growth — within seconds.",
  keywords: [
    "ecommerce AI",
    "D2C growth",
    "conversion audit",
    "Shopify analyzer",
    "brand strategy AI",
  ],
  openGraph: {
    title: "BrandPilot AI",
    description: "Your AI co-founder for ecommerce growth.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/*
          Fonts loaded via CSS link for maximum portability.
          To upgrade to next/font for build-time optimization on Vercel,
          replace these <link> tags with:
            import { Montserrat, Manrope } from "next/font/google";
          and apply variables to <html className={...}>.
          Both approaches work — link tags are the pragmatic default here.

          To swap Manrope → real Glacial Indifference: replace the second
          link below with a self-hosted @font-face declaration in globals.css.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-white text-ink-900 antialiased" style={{
        // Set CSS vars to match what next/font would have produced
        ['--font-heading' as any]: '"Montserrat", system-ui, sans-serif',
        ['--font-body' as any]: '"Manrope", system-ui, sans-serif',
      }}>
        {children}
      </body>
    </html>
  );
}

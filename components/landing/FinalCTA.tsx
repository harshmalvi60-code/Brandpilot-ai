"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { Logo } from "./Logo";

export function FinalCTA() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-br from-indigo-brand/15 via-rose-brand/12 to-amber-brand/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-heading text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.02] tracking-[-0.03em] text-ink-900">
          Your competitors don't have
          <br />
          <span className="text-gradient">this kind of clarity.</span>
        </h2>
        <p className="mt-6 text-[17px] text-ink-500 max-w-xl mx-auto leading-[1.55]">
          Run your first analysis free. Get a real teaser, see the depth, decide if it's worth ₹1,499.
        </p>
        <div className="mt-9 flex items-center justify-center gap-3 flex-wrap">
          <a href="#analyze" className="btn-primary !py-3.5 !px-6 text-[15px]">
            Analyze my store free
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link href="/dashboard" className="btn-secondary !py-3.5 !px-6 text-[15px]">
            Explore live demo
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <Logo size={24} />
              <span className="font-heading font-semibold tracking-tight text-ink-900">
                {BRAND.name}
                <span className="ml-1 text-ink-400 font-medium">{BRAND.suffix}</span>
              </span>
            </div>
            <p className="mt-3 text-[13px] text-ink-500 leading-[1.55] max-w-xs">
              {BRAND.tagline}
            </p>
            <div className="mt-4 text-[11.5px] text-ink-400 uppercase tracking-[0.14em]">
              A {BRAND.parent} product
            </div>
          </div>

          <FooterCol
            title="Product"
            links={[
              { label: "How it works", href: "#how" },
              { label: "What you get", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "Live demo", href: "/dashboard" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { label: "About", href: "#" },
              { label: "Contact", href: "#" },
              { label: "Privacy", href: "#" },
              { label: "Terms", href: "#" },
            ]}
          />
          <FooterCol
            title="Resources"
            links={[
              { label: "D2C growth guide", href: "#" },
              { label: "Conversion benchmarks", href: "#" },
              { label: "Brand audit checklist", href: "#" },
              { label: "Founder playbooks", href: "#" },
            ]}
          />
        </div>

        <div className="mt-12 pt-7 border-t border-ink-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[12.5px] text-ink-400">
            © {new Date().getFullYear()} {BRAND.parent}. All rights reserved.
          </div>
          <div className="flex items-center gap-5 text-[12.5px] text-ink-400">
            <span>Made for founders shipping fast</span>
            <span className="w-1 h-1 bg-ink-200 rounded-full" />
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="text-[11.5px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-[14px] text-ink-700 hover:text-ink-900 transition">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

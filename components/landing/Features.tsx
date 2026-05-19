"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Zap,
  Compass,
  Eye,
  MessageSquareQuote,
  Megaphone,
  Film,
  BadgeDollarSign,
  Package,
  Mail,
  Layers,
  ShieldCheck,
  Repeat,
  Map,
} from "lucide-react";
import { SectionHeader } from "./HowItWorks";

const FEATURES = [
  { icon: Activity, color: "#4F46E5", title: "Website analysis", desc: "Full technical and UX audit across mobile and desktop." },
  { icon: Zap, color: "#EC4899", title: "Conversion audit", desc: "Funnel-stage drop-off mapped to specific friction points." },
  { icon: Compass, color: "#8B5CF6", title: "Brand positioning", desc: "Where you sit, where you should sit, and how to get there." },
  { icon: Eye, color: "#06B6D4", title: "Competitor intel", desc: "What top 3 in your category do well — and what to steal." },
  { icon: MessageSquareQuote, color: "#F59E0B", title: "Brand voice", desc: "Tone playbook with before/after copy rewrites." },
  { icon: Megaphone, color: "#EC4899", title: "Ad angles", desc: "6+ high-conviction creative concepts with hooks and formats." },
  { icon: Film, color: "#8B5CF6", title: "Viral content ideas", desc: "Reel & short-form concepts scored by virality potential." },
  { icon: BadgeDollarSign, color: "#10B981", title: "Offer optimization", desc: "Replace generic discounts with system-led offers." },
  { icon: Package, color: "#F59E0B", title: "Upsell & bundles", desc: "Where to upsell, what to bundle, why customers will say yes." },
  { icon: Mail, color: "#06B6D4", title: "Email/SMS flows", desc: "Welcome, cart, post-purchase, winback — fully scripted." },
  { icon: Layers, color: "#4F46E5", title: "Landing improvements", desc: "Section-by-section homepage and PDP fixes, prioritized." },
  { icon: ShieldCheck, color: "#10B981", title: "Trust builders", desc: "What's missing, what's there, what to add first." },
  { icon: Repeat, color: "#F59E0B", title: "Retention plays", desc: "Move first-time buyers into 3+ order customers." },
  { icon: Map, color: "#4F46E5", title: "30-day roadmap", desc: "Week-by-week execution plan with priorities and impact." },
];

export function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-ink-50/40 border-y border-ink-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="What you get"
          title="14 sections of real ecommerce intelligence."
          subtitle="Not generic advice. Not a checklist. A senior growth consultant's playbook, made specifically for your store."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 8) * 0.04 }}
              className="group relative bg-white border border-ink-200 rounded-2xl p-5 hover:border-ink-300 hover:shadow-card transition-all"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: `${f.color}14` }}
              >
                <f.icon className="w-4.5 h-4.5" style={{ color: f.color, width: 18, height: 18 }} />
              </div>
              <h3 className="mt-4 font-heading text-[15.5px] tracking-tight text-ink-900">
                {f.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.5] text-ink-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

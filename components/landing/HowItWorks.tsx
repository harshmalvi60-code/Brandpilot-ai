"use client";

import { motion } from "framer-motion";
import { Globe, Brain, Target } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Globe,
    color: "#4F46E5",
    soft: "#EEF0FF",
    title: "Drop your store URL",
    desc: "Paste any Shopify, WooCommerce, or custom ecommerce URL. We scan your homepage, PDPs, checkout, and competitive set.",
  },
  {
    n: "02",
    icon: Brain,
    color: "#8B5CF6",
    soft: "#F4EEFF",
    title: "AI runs a 14-point teardown",
    desc: "Conversion, positioning, brand voice, offer architecture, ads, content, retention — everything a senior growth consultant would audit.",
  },
  {
    n: "03",
    icon: Target,
    color: "#EC4899",
    soft: "#FFEBF4",
    title: "Get a 30-day playbook",
    desc: "Not a PDF. A live dashboard with ad angles, content scripts, email flows, bundle ideas, and a week-by-week roadmap.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 lg:py-32 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="How it works"
          title="From URL to growth playbook in 90 seconds."
          subtitle="No onboarding calls. No integrations. No bloat. Just paste and analyze."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-5 lg:gap-6">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card-premium p-7 lg:p-8 relative"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-heading font-semibold tracking-[0.14em] uppercase"
                  style={{ color: s.color }}
                >
                  Step {s.n}
                </span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: s.soft }}
                >
                  <s.icon className="w-5 h-5" style={{ color: s.color }} />
                </div>
              </div>
              <h3 className="mt-6 font-heading text-[22px] leading-[1.15] tracking-tight text-ink-900">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-ink-500">{s.desc}</p>

              {/* Decorative connector dot */}
              {i < STEPS.length - 1 && (
                <div
                  className="hidden lg:block absolute -right-3 top-1/2 w-6 h-px"
                  style={{
                    background: `linear-gradient(90deg, ${s.color}40, transparent)`,
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="text-[11px] uppercase tracking-[0.16em] text-ink-400 font-semibold">
        {eyebrow}
      </div>
      <h2 className="mt-4 font-heading text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-[-0.025em] text-ink-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-[17px] lg:text-[18px] text-ink-500 leading-[1.55] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

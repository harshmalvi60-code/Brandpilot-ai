"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING } from "@/lib/brand";
import { SectionHeader } from "./HowItWorks";

const TIERS = [
  { key: "starter", data: PRICING.starter, badge: null, accent: "#4F46E5", soft: "#EEF0FF" },
  { key: "pro", data: PRICING.pro, badge: "Most popular", accent: "#EC4899", soft: "#FFEBF4" },
  { key: "agency", data: PRICING.agency, badge: null, accent: "#F59E0B", soft: "#FFF6E5" },
] as const;

export function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Pricing"
          title="One report can change the next quarter."
          subtitle="Free teaser preview for every store. Pay only when you want the full playbook."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {TIERS.map((t, i) => {
            const isPopular = !!t.badge;
            return (
              <motion.div
                key={t.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                className={`relative card-premium p-7 lg:p-8 ${
                  isPopular ? "ring-2 ring-ink-900" : ""
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-7 inline-flex items-center gap-1.5 bg-ink-900 text-white text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full">
                    {t.badge}
                  </div>
                )}

                <div
                  className="inline-flex items-center text-[11px] uppercase tracking-[0.14em] font-semibold px-2 py-1 rounded-md"
                  style={{ color: t.accent, background: t.soft }}
                >
                  {t.data.name}
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-heading text-[44px] tracking-tight text-ink-900">
                    ₹{t.data.priceINR.toLocaleString("en-IN")}
                  </span>
                  <span className="text-ink-400 text-[14px]">
                    {t.key === "starter" ? "/ report" : "/ month"}
                  </span>
                </div>
                <div className="text-[12.5px] text-ink-500 mt-1">
                  or ${t.data.priceUSD} {t.key === "starter" ? "USD one-time" : "USD/mo"}
                </div>
                <p className="mt-4 text-[14px] text-ink-600 leading-[1.55]">
                  {t.data.description}
                </p>

                <a
                  href={t.data.razorpayLink}
                  className={`mt-6 block text-center text-[14.5px] font-medium rounded-xl py-3 transition ${
                    isPopular
                      ? "btn-primary !block !w-full"
                      : "bg-white border border-ink-200 hover:border-ink-400 text-ink-900"
                  }`}
                >
                  {t.key === "starter" ? "Get my report" : "Start free analysis"}
                </a>

                <div className="mt-7 space-y-2.5">
                  {t.data.features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5">
                      <div
                        className="mt-[3px] w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: t.soft }}
                      >
                        <Check className="w-2.5 h-2.5" style={{ color: t.accent }} />
                      </div>
                      <span className="text-[14px] text-ink-700 leading-snug">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center text-[12.5px] text-ink-500">
          All plans backed by a 7-day refund window · GST extra for India · Cancel anytime
        </div>
      </div>
    </section>
  );
}

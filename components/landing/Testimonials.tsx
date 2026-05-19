"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeader } from "./HowItWorks";

const TESTIMONIALS = [
  {
    quote:
      "I've paid consultants 40× this for half the depth. The 14-day starter ritual idea alone paid for the year.",
    name: "Priya Ramesh",
    role: "Founder, Lumevera",
    color: "#4F46E5",
    soft: "#EEF0FF",
  },
  {
    quote:
      "We rewrote our hero based on the audit and homepage CTR jumped 28% in week one. No exaggeration.",
    name: "Karan Mehta",
    role: "Founder, Northwild",
    color: "#EC4899",
    soft: "#FFEBF4",
  },
  {
    quote:
      "The ad angles were eerily good. We've shot four UGC concepts straight from the playbook.",
    name: "Anika Joshi",
    role: "Marketing lead, Atelier Skin",
    color: "#F59E0B",
    soft: "#FFF6E5",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-ink-50/40 border-y border-ink-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Founders are saying"
          title="The kind of clarity you usually pay a consultant for."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-premium p-7 lg:p-8 flex flex-col"
            >
              <Quote className="w-7 h-7" style={{ color: t.color, opacity: 0.85 }} />
              <p className="mt-5 text-[16px] leading-[1.55] text-ink-800 flex-1">
                {t.quote}
              </p>
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-ink-100">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-heading text-[13px] font-semibold"
                  style={{ background: t.soft, color: t.color }}
                >
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-[14px] font-medium text-ink-900">{t.name}</div>
                  <div className="text-[12.5px] text-ink-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

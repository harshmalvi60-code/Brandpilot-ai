"use client";

import { motion } from "framer-motion";
import { Check, X, ArrowRight, MessageSquareQuote } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function VoiceSection({ data }: { data: AnalysisPayload }) {
  const v = data.brandVoice;
  return (
    <SectionShell
      eyebrow="Brand voice"
      title="The way you talk is the way you sell."
      description="Your current copy reads slightly clinical with occasional ad-cliché. Here's the tone shift, the rules, and three rewrites you can ship today."
      accent="#06B6D4"
    >
      {/* Tone comparison */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card-premium p-6">
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
            Current tone
          </div>
          <p className="mt-3 text-[14.5px] text-ink-700 leading-[1.55]">{v.currentTone}</p>
        </div>
        <div className="card-premium p-6 ring-1 ring-cyan-brand/20">
          <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-cyan-brand">
            Recommended tone
          </div>
          <p className="mt-3 text-[14.5px] text-ink-900 font-medium leading-[1.55]">{v.recommendedTone}</p>
        </div>
      </div>

      {/* Do / Don't */}
      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="card-premium p-6">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-emerald-brand">
            <Check className="w-3.5 h-3.5" />
            Do
          </div>
          <ul className="mt-4 space-y-2.5">
            {v.do.map((d, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-start gap-2.5 text-[13.5px] text-ink-700"
              >
                <Check className="w-3.5 h-3.5 text-emerald-brand mt-0.5 flex-shrink-0" />
                {d}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="card-premium p-6">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-rose-brand">
            <X className="w-3.5 h-3.5" />
            Don't
          </div>
          <ul className="mt-4 space-y-2.5">
            {v.dont.map((d, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-start gap-2.5 text-[13.5px] text-ink-700"
              >
                <X className="w-3.5 h-3.5 text-rose-brand mt-0.5 flex-shrink-0" />
                {d}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Before/after rewrites */}
      <div className="mt-10">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-4">
          Before · after · three rewrites to ship today
        </div>
        <div className="space-y-4">
          {v.examples.map((ex, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-premium p-6"
            >
              <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-4 items-center">
                <div>
                  <div className="text-[10.5px] uppercase tracking-[0.12em] text-ink-400 font-semibold">
                    Before
                  </div>
                  <p className="mt-2 text-[14px] text-ink-500 leading-[1.55] line-through decoration-ink-200">
                    {ex.before}
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-cyan-soft flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-brand" />
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] uppercase tracking-[0.12em] font-semibold text-cyan-brand">
                    After
                  </div>
                  <p className="mt-2 font-heading text-[15.5px] text-ink-900 leading-[1.45] tracking-tight">
                    {ex.after}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

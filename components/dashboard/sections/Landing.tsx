"use client";

import { motion } from "framer-motion";
import { Layers, TrendingUp, Wrench, AlertOctagon } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

const PRIORITY = {
  Critical: { color: "#EC4899", bg: "#FFEBF4" },
  High: { color: "#F59E0B", bg: "#FFF6E5" },
  Medium: { color: "#4F46E5", bg: "#EEF0FF" },
  Low: { color: "#10B981", bg: "#E6FBF3" },
} as const;

export function LandingSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Landing page fixes"
      title="Five section-level fixes, prioritized by impact."
      description="We've torn down your homepage and PDP section-by-section. Here's what to fix first, what each fix should look like, and the projected lift."
      accent="#4F46E5"
    >
      <div className="space-y-3">
        {data.landingImprovements.map((l, i) => {
          const p = PRIORITY[l.priority as keyof typeof PRIORITY] || PRIORITY.Medium;
          return (
            <motion.div
              key={l.section + i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-premium p-6"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-indigo-soft flex items-center justify-center flex-shrink-0">
                    <Layers className="w-4 h-4 text-indigo-brand" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading text-[16.5px] tracking-tight text-ink-900">
                        {l.section}
                      </h3>
                      <span
                        className="text-[10.5px] uppercase tracking-[0.1em] font-semibold px-2 py-0.5 rounded"
                        style={{ background: p.bg, color: p.color }}
                      >
                        {l.priority}
                      </span>
                    </div>
                    <div className="mt-2 flex items-start gap-2">
                      <AlertOctagon className="w-3.5 h-3.5 text-rose-brand mt-0.5 flex-shrink-0" />
                      <p className="text-[13.5px] text-ink-600 leading-[1.55]">{l.issue}</p>
                    </div>
                    <div className="mt-2 flex items-start gap-2">
                      <Wrench className="w-3.5 h-3.5 text-ink-400 mt-0.5 flex-shrink-0" />
                      <p className="text-[13.5px] text-ink-800 leading-[1.55] font-medium">{l.fix}</p>
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-soft text-emerald-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {l.impact}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}

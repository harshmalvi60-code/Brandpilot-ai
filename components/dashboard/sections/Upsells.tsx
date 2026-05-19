"use client";

import { motion } from "framer-motion";
import { Package, Zap } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function UpsellsSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Upsells & bundles"
      title="Four moments to raise AOV without raising prices."
      description="Each upsell is mapped to a specific buying moment, with the psychological hook and the data behind why it works."
      accent="#8B5CF6"
    >
      <div className="grid lg:grid-cols-2 gap-4">
        {data.upsells.map((u, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="card-premium p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-violet-soft flex items-center justify-center flex-shrink-0">
                  <Package className="w-4 h-4 text-violet-brand" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-violet-brand">
                    {u.type}
                  </div>
                  <div className="text-[13px] text-ink-500 mt-0.5">{u.trigger}</div>
                </div>
              </div>
            </div>

            <h3 className="mt-5 font-heading text-[18px] tracking-tight text-ink-900 leading-snug">
              "{u.suggestion}"
            </h3>

            <div className="mt-4 pt-4 border-t border-ink-100 flex items-start gap-2 text-[13px] text-ink-600 leading-[1.55]">
              <Zap className="w-3.5 h-3.5 mt-0.5 text-amber-brand flex-shrink-0" />
              <span>
                <span className="font-medium text-ink-700">Why: </span>
                {u.rationale}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

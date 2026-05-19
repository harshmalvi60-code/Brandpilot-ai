"use client";

import { motion } from "framer-motion";
import { Repeat, TrendingUp } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function RetentionSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Retention engine"
      title="Acquisition gets noisy. Retention compounds."
      description="Five plays designed to convert first-time buyers into 3+ order customers. Lift estimates are based on category cohort data."
      accent="#F59E0B"
    >
      <div className="space-y-3">
        {data.retention.map((r, i) => (
          <motion.div
            key={r.play}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="card-premium p-6"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-amber-soft flex items-center justify-center flex-shrink-0">
                  <Repeat className="w-4 h-4 text-amber-brand" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-[17px] tracking-tight text-ink-900 leading-snug">
                    {r.play}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-ink-600 leading-[1.6]">{r.desc}</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-amber-soft text-amber-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
                <TrendingUp className="w-3.5 h-3.5" />
                {r.expectedLift}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

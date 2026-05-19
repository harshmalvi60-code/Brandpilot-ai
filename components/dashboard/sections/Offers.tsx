"use client";

import { motion } from "framer-motion";
import { AlertTriangle, BadgeDollarSign, TrendingUp } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function OffersSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Offer architecture"
      title="Stop discounting. Start architecting."
      description="Generic discounts train customers to wait. Here's a system-led offer mix designed to lift AOV, capture intent, and protect margin."
      accent="#10B981"
    >
      {/* Current offer with problem */}
      <div className="card-premium p-7 bg-ink-50/40 border-ink-200">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
              Current offer
            </div>
            <p className="mt-3 font-heading text-[20px] tracking-tight text-ink-700 leading-[1.3]">
              {data.offers.current}
            </p>
          </div>
        </div>
        <div className="mt-5 pt-5 border-t border-ink-200 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-brand mt-0.5 flex-shrink-0" />
          <div className="text-[13.5px] text-ink-600 leading-[1.55]">
            <span className="font-medium text-ink-800">Why it's hurting you: </span>
            {data.offers.problem}
          </div>
        </div>
      </div>

      {/* Recommended offers */}
      <div className="mt-8">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-4">
          Recommended · 3 offers to replace your discount
        </div>
        <div className="space-y-3">
          {data.offers.recommended.map((o, i) => (
            <motion.div
              key={o.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="card-premium p-6"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-emerald-soft flex items-center justify-center flex-shrink-0">
                    <BadgeDollarSign className="w-4 h-4 text-emerald-brand" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-[17px] tracking-tight text-ink-900">{o.name}</h3>
                    <p className="mt-2 text-[13.5px] text-ink-600 leading-[1.6]">{o.desc}</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-soft text-emerald-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {o.impact}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

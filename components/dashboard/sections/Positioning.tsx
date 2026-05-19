"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function PositioningSection({ data }: { data: AnalysisPayload }) {
  const p = data.positioning;
  return (
    <SectionShell
      eyebrow="Brand positioning"
      title="Where you sit. Where you should sit."
      description="Positioning is the most leveraged decision a D2C brand makes. We've mapped your current claim and the most defensible white-space in your category."
      accent="#EC4899"
    >
      {/* Current vs Recommended */}
      <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-4 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="card-premium p-7"
        >
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
            Current positioning
          </div>
          <p className="mt-4 font-heading text-[20px] leading-[1.3] tracking-tight text-ink-700">
            "{p.currentPositioning}"
          </p>
          <div className="mt-5 pt-5 border-t border-ink-100">
            <div className="text-[12px] text-ink-500 leading-[1.6]">
              <span className="font-medium text-ink-700">Problem:</span> {p.problem}
            </div>
          </div>
        </motion.div>

        <div className="hidden lg:flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-brand via-violet-brand to-rose-brand flex items-center justify-center shadow-glow">
            <ArrowRight className="w-5 h-5 text-white" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="card-premium p-7 relative overflow-hidden ring-1 ring-rose-brand/20"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-rose-brand via-violet-brand to-indigo-brand" />
          <div className="flex items-center justify-between">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-rose-brand">
              Recommended positioning
            </div>
            <Compass className="w-4 h-4 text-rose-brand" />
          </div>
          <p className="mt-4 font-heading text-[20px] leading-[1.3] tracking-tight text-ink-900">
            "{p.recommendedPositioning}"
          </p>
          <ul className="mt-5 pt-5 border-t border-ink-100 space-y-2">
            {p.why.map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px] text-ink-600 leading-[1.55]">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-brand flex-shrink-0" />
                {w}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* 3 pillars */}
      <div className="mt-10">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-4">
          Three pillars to execute the new positioning
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {p.pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
              className="card-premium p-6"
            >
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center font-heading text-[12px] font-bold text-white"
                style={{
                  background:
                    i === 0 ? "#4F46E5" : i === 1 ? "#8B5CF6" : "#EC4899",
                }}
              >
                {i + 1}
              </div>
              <h3 className="mt-4 font-heading text-[17px] tracking-tight text-ink-900">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[13.5px] text-ink-500 leading-[1.55]">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

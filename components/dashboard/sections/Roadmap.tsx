"use client";

import { motion } from "framer-motion";
import { Map, CheckSquare } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

const ACCENTS = ["#4F46E5", "#8B5CF6", "#EC4899", "#F59E0B"];

export function RoadmapSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="30-day roadmap"
      title="Four weeks of execution. No fluff."
      description="The exact sequence we'd ship if this were our own brand. Each week builds on the last — start at week one, no skipping."
      accent="#4F46E5"
    >
      <div className="space-y-5">
        {data.roadmap.map((w, i) => (
          <motion.div
            key={w.week}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="card-premium p-7 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 bottom-0 w-1"
              style={{ background: ACCENTS[i] }}
            />
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${ACCENTS[i]}14` }}
                >
                  <Map className="w-5 h-5" style={{ color: ACCENTS[i] }} />
                </div>
                <div>
                  <div
                    className="text-[11px] uppercase tracking-[0.14em] font-semibold"
                    style={{ color: ACCENTS[i] }}
                  >
                    {w.week}
                  </div>
                  <h3 className="mt-1.5 font-heading text-[22px] tracking-tight text-ink-900 leading-tight">
                    {w.title}
                  </h3>
                </div>
              </div>
              <span className="text-[12px] text-ink-400 font-medium">
                {w.items.length} tasks
              </span>
            </div>

            <ul className="mt-6 space-y-2.5 pl-1">
              {w.items.map((task, j) => (
                <motion.li
                  key={j}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + j * 0.03 }}
                  className="flex items-start gap-3 text-[14px] text-ink-700 leading-[1.55]"
                >
                  <CheckSquare
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    style={{ color: ACCENTS[i] }}
                  />
                  <span>{task}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 card-premium p-6 bg-gradient-to-br from-ink-900 to-ink-700 text-white border-0">
        <div className="text-[11px] uppercase tracking-[0.14em] text-white/60 font-semibold">
          After 30 days
        </div>
        <h3 className="mt-2 font-heading text-[22px] tracking-tight">
          Re-scan and compare your scores against today's baseline.
        </h3>
        <p className="mt-3 text-[13.5px] text-white/70 leading-[1.6] max-w-2xl">
          Most founders see brand and conversion scores move 12–20 points in the first cycle
          when this roadmap is shipped end-to-end. We'll show you exactly which fixes drove which lift.
        </p>
      </div>
    </SectionShell>
  );
}

"use client";

import { motion } from "framer-motion";
import { Mail, Target } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function FlowsSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Email & SMS flows"
      title="Four lifecycle flows that quietly run your business."
      description="Welcome. Cart recovery. Post-purchase. Winback. Each one scripted, sequenced, and benchmarked to a target KPI."
      accent="#06B6D4"
    >
      <div className="space-y-4">
        {data.flows.map((f, i) => (
          <motion.div
            key={f.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="card-premium p-7"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-cyan-soft flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4.5 h-4.5 text-cyan-brand" style={{ width: 18, height: 18 }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-[18px] tracking-tight text-ink-900">{f.name}</h3>
                  <div className="text-[12.5px] text-ink-500 mt-0.5">{f.channel}</div>
                  <p className="mt-2 text-[13.5px] text-ink-600 leading-[1.55]">{f.purpose}</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-cyan-soft text-cyan-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
                <Target className="w-3.5 h-3.5" />
                {f.kpi}
              </div>
            </div>

            <ol className="mt-6 space-y-2.5">
              {f.steps.map((s, j) => (
                <li key={j} className="flex items-start gap-3 text-[13.5px] text-ink-700 leading-[1.55]">
                  <span className="flex-shrink-0 mt-[3px] w-5 h-5 rounded-md bg-ink-900 text-white text-[10.5px] font-heading font-bold flex items-center justify-center">
                    {j + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

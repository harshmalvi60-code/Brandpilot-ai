"use client";

import { motion } from "framer-motion";
import { ChevronDown, MapPin, Wrench, TrendingUp } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function ConversionSection({ data }: { data: AnalysisPayload }) {
  const stages = data.conversionAudit.heroFunnel;
  const max = stages[0].value;

  return (
    <SectionShell
      eyebrow="Conversion audit"
      title="Where 100% of visitors became 1.4% of buyers."
      description="The five-stage funnel — and the four friction points where most of the drop-off happens."
      accent="#EC4899"
    >
      {/* Funnel viz */}
      <div className="card-premium p-7 lg:p-8">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-6">
          Funnel · last 10,000 sessions
        </div>
        <div className="space-y-3">
          {stages.map((s, i) => {
            const width = (s.value / max) * 100;
            return (
              <motion.div
                key={s.stage}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="flex items-center justify-between text-[13px] mb-1.5">
                  <span className="text-ink-700 font-medium">{s.stage}</span>
                  <div className="flex items-center gap-3 text-ink-500">
                    <span className="tabular-nums text-ink-900 font-medium">{s.value.toLocaleString()}</span>
                    {i > 0 && (
                      <span className="inline-flex items-center gap-1 text-[12px] text-rose-brand">
                        <ChevronDown className="w-3 h-3" /> {s.dropPct}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-9 bg-ink-50 rounded-lg overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-lg"
                    style={{
                      background: `linear-gradient(90deg, ${stageColor(i)}, ${stageColor(i)}cc)`,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-ink-100 flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="text-[12.5px] text-ink-500">Overall conversion</div>
            <div className="font-heading text-[28px] tracking-tight text-ink-900 tabular-nums">
              1.42%
            </div>
          </div>
          <div>
            <div className="text-[12.5px] text-ink-500">Category benchmark</div>
            <div className="font-heading text-[28px] tracking-tight text-ink-900 tabular-nums">
              2.10%
            </div>
          </div>
          <div>
            <div className="text-[12.5px] text-ink-500">Projected with fixes</div>
            <div className="font-heading text-[28px] tracking-tight text-emerald-brand tabular-nums">
              2.45%
            </div>
          </div>
        </div>
      </div>

      {/* Friction points */}
      <div className="mt-8">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-4">
          Friction points · prioritized
        </div>
        <div className="space-y-3">
          {data.conversionAudit.friction.map((f, i) => (
            <motion.div
              key={f.where}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card-premium p-6"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[12px] text-ink-500">
                    <MapPin className="w-3.5 h-3.5 text-rose-brand" />
                    <span className="font-medium text-ink-700">{f.where}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-[17px] tracking-tight text-ink-900 leading-snug">
                    {f.issue}
                  </h3>
                  <div className="mt-3 flex items-start gap-2">
                    <Wrench className="w-3.5 h-3.5 text-ink-400 mt-0.5 flex-shrink-0" />
                    <p className="text-[13.5px] text-ink-600 leading-[1.55]">{f.fix}</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-rose-soft text-rose-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {f.impact}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function stageColor(i: number) {
  const palette = ["#4F46E5", "#6366F1", "#8B5CF6", "#EC4899", "#F59E0B"];
  return palette[i] || palette[palette.length - 1];
}

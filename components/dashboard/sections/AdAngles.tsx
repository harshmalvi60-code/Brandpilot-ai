"use client";

import { motion } from "framer-motion";
import { Megaphone, Target, Layers, Users } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function AdAnglesSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Ad angles"
      title="Six creative concepts worth testing this month."
      description="Each angle is built for your positioning and your customer's stage of awareness. Higher scores = stronger conviction based on category benchmarks."
      accent="#F59E0B"
    >
      <div className="grid lg:grid-cols-2 gap-4">
        {data.adAngles.map((a, i) => (
          <motion.div
            key={a.angle}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="card-premium p-6 relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-amber-soft flex items-center justify-center flex-shrink-0">
                  <Megaphone className="w-4 h-4 text-amber-brand" />
                </div>
                <h3 className="font-heading text-[16.5px] tracking-tight text-ink-900 leading-snug">
                  {a.angle}
                </h3>
              </div>
              <Score score={a.score} />
            </div>

            <div className="mt-5 rounded-xl bg-ink-50 border border-ink-100 p-4">
              <div className="text-[10.5px] uppercase tracking-[0.12em] text-ink-400 font-semibold">
                Hook
              </div>
              <p className="mt-1.5 font-heading text-[15px] text-ink-900 leading-[1.4] tracking-tight">
                "{a.hook}"
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-[11.5px]">
              <Meta Icon={Layers} label="Format" value={a.format} />
              <Meta Icon={Target} label="Platform" value={a.platform} />
              <Meta Icon={Users} label="Target" value={a.targets} />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function Score({ score }: { score: number }) {
  const color = score >= 88 ? "#10B981" : score >= 82 ? "#F59E0B" : "#6C6C75";
  return (
    <div className="text-right flex-shrink-0">
      <div className="text-[10px] uppercase tracking-[0.12em] text-ink-400 font-semibold">Score</div>
      <div className="font-heading text-[20px] tabular-nums leading-none mt-0.5" style={{ color }}>
        {score}
      </div>
    </div>
  );
}

function Meta({ Icon, label, value }: { Icon: any; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1 text-ink-400 font-medium">
        <Icon className="w-3 h-3" />
        {label}
      </div>
      <div className="mt-1 text-ink-800 leading-snug">{value}</div>
    </div>
  );
}

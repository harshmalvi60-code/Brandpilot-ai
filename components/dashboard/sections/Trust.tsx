"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle2, Circle, CircleDashed } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell, StatusBadge } from "./_shared";

export function TrustSection({ data }: { data: AnalysisPayload }) {
  const counts = {
    ok: data.trustBuilders.filter((t) => t.status === "ok").length,
    partial: data.trustBuilders.filter((t) => t.status === "partial").length,
    missing: data.trustBuilders.filter((t) => t.status === "missing").length,
  };

  return (
    <SectionShell
      eyebrow="Trust builders"
      title="The fastest way to move conversion is to remove doubt."
      description="Seven trust signals customers expect at your price point. Here's what you have, what's half-built, and what's missing."
      accent="#10B981"
    >
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <SummaryCard
          icon={CheckCircle2}
          value={counts.ok}
          label="In place"
          color="#10B981"
          bg="#E6FBF3"
        />
        <SummaryCard
          icon={CircleDashed}
          value={counts.partial}
          label="Half-built"
          color="#F59E0B"
          bg="#FFF6E5"
        />
        <SummaryCard
          icon={Circle}
          value={counts.missing}
          label="Missing"
          color="#EC4899"
          bg="#FFEBF4"
        />
      </div>

      {/* Items */}
      <div className="mt-6 space-y-3">
        {data.trustBuilders.map((t, i) => (
          <motion.div
            key={t.item}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
            className="card-premium p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-emerald-soft flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4 text-emerald-brand" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-[15.5px] tracking-tight text-ink-900 leading-snug">
                    {t.item}
                  </h3>
                  <p className="mt-2 text-[13px] text-ink-500 leading-[1.55]">{t.why}</p>
                </div>
              </div>
              <StatusBadge status={t.status as any} />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function SummaryCard({
  icon: Icon,
  value,
  label,
  color,
  bg,
}: {
  icon: any;
  value: number;
  label: string;
  color: string;
  bg: string;
}) {
  return (
    <div className="card-premium p-5">
      <div className="flex items-center justify-between">
        <span
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: bg }}
        >
          <Icon className="w-4 h-4" style={{ color }} />
        </span>
        <span className="font-heading text-[28px] tabular-nums" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="mt-3 text-[12.5px] text-ink-500">{label}</div>
    </div>
  );
}

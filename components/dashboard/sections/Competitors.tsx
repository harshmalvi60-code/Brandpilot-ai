"use client";

import { motion } from "framer-motion";
import { Shield, Crosshair, Lightbulb } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function CompetitorsSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Competitor intel"
      title="Four brands eating your search volume. Here's what to steal."
      description="We've benchmarked four category leaders. For each: what they do better than you, the gap in their armor, and what's worth borrowing."
      accent="#06B6D4"
    >
      <div className="grid lg:grid-cols-2 gap-4">
        {data.competitorIntel.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="card-premium p-7 relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-cyan-soft flex items-center justify-center font-heading font-bold text-cyan-brand text-[15px]">
                  {c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-heading text-[18px] tracking-tight text-ink-900">{c.name}</h3>
                  <div className="text-[11.5px] text-ink-500">Category competitor</div>
                </div>
              </div>
              <ThreatBadge score={c.threat} />
            </div>

            <div className="mt-6 space-y-4">
              <Row
                Icon={Shield}
                color="#10B981"
                label="Their strength"
                text={c.strength}
              />
              <Row
                Icon={Crosshair}
                color="#EC4899"
                label="Their gap"
                text={c.gap}
              />
              <Row
                Icon={Lightbulb}
                color="#F59E0B"
                label="What to steal"
                text={c.steal}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function ThreatBadge({ score }: { score: number }) {
  const color = score >= 75 ? "#EC4899" : score >= 60 ? "#F59E0B" : "#10B981";
  const bg = score >= 75 ? "#FFEBF4" : score >= 60 ? "#FFF6E5" : "#E6FBF3";
  return (
    <div
      className="flex flex-col items-end px-3 py-2 rounded-lg"
      style={{ background: bg }}
    >
      <div className="text-[10px] uppercase tracking-[0.12em] font-semibold" style={{ color }}>
        Threat
      </div>
      <div className="font-heading text-[20px] tabular-nums leading-none mt-0.5" style={{ color }}>
        {score}
      </div>
    </div>
  );
}

function Row({
  Icon,
  color,
  label,
  text,
}: {
  Icon: any;
  color: string;
  label: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}14` }}
      >
        <Icon className="w-3.5 h-3.5" style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] uppercase tracking-[0.12em] font-semibold" style={{ color }}>
          {label}
        </div>
        <div className="mt-1 text-[13.5px] text-ink-700 leading-[1.55]">{text}</div>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell, StatusBadge } from "./_shared";

export function WebsiteAuditSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Website audit"
      title="What's helping you sell — and what's leaking intent."
      description={data.websiteAudit.summary}
      accent="#8B5CF6"
    >
      <div className="grid sm:grid-cols-2 gap-3">
        {data.websiteAudit.checks.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
            className="card-premium p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <StatusIcon status={c.status as any} />
                <div className="min-w-0">
                  <div className="text-[14.5px] font-medium text-ink-900 leading-snug">{c.label}</div>
                  <div className="mt-1.5 text-[12.5px] text-ink-500">
                    <span className="tabular-nums">{c.value}</span>
                    <span className="text-ink-300 mx-1.5">·</span>
                    <span>target: <span className="text-ink-700">{c.target}</span></span>
                  </div>
                </div>
              </div>
              <StatusBadge status={c.status as any} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 card-premium p-6 bg-ink-50/40">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
          Counts at a glance
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          <SummaryStat
            value={data.websiteAudit.checks.filter((c) => c.status === "ok").length}
            label="Healthy"
            color="#10B981"
          />
          <SummaryStat
            value={data.websiteAudit.checks.filter((c) => c.status === "warn").length}
            label="Needs work"
            color="#F59E0B"
          />
          <SummaryStat
            value={data.websiteAudit.checks.filter((c) => c.status === "fail").length}
            label="Critical"
            color="#EC4899"
          />
        </div>
      </div>
    </SectionShell>
  );
}

function StatusIcon({ status }: { status: "ok" | "warn" | "fail" }) {
  const map = {
    ok: { Icon: CheckCircle2, color: "#10B981", bg: "#E6FBF3" },
    warn: { Icon: AlertTriangle, color: "#F59E0B", bg: "#FFF6E5" },
    fail: { Icon: XCircle, color: "#EC4899", bg: "#FFEBF4" },
  } as const;
  const c = map[status];
  return (
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: c.bg }}
    >
      <c.Icon className="w-4 h-4" style={{ color: c.color }} />
    </div>
  );
}

function SummaryStat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div>
      <div className="font-heading text-[32px] leading-none text-ink-900 tabular-nums" style={{ color }}>
        {value}
      </div>
      <div className="mt-2 text-[12.5px] text-ink-500">{label}</div>
    </div>
  );
}

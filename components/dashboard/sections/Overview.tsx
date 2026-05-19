"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Target, TrendingUp, Zap } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import type { SectionKey } from "../DashboardShell";

export function OverviewSection({
  data,
  onNavigate,
}: {
  data: AnalysisPayload;
  onNavigate: (k: SectionKey) => void;
}) {
  const scores = [
    { key: "brand", label: "Brand", value: data.scores.brand, color: "#4F46E5" },
    { key: "opportunity", label: "Opportunity", value: data.scores.opportunity, color: "#EC4899", highlight: true },
    { key: "conversion", label: "Conversion", value: data.scores.conversion, color: "#F59E0B" },
    { key: "trust", label: "Trust", value: data.scores.trust, color: "#10B981" },
    { key: "retention", label: "Retention", value: data.scores.retention, color: "#06B6D4" },
    { key: "content", label: "Content", value: data.scores.content, color: "#8B5CF6" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
            Welcome back · {data.meta.brandName}
          </div>
          <h1 className="mt-2.5 font-heading text-[32px] sm:text-[40px] lg:text-[44px] tracking-[-0.025em] leading-[1.05] text-ink-900">
            Your growth report is{" "}
            <span className="text-gradient">ready.</span>
          </h1>
          <p className="mt-4 text-[15.5px] text-ink-500 leading-[1.6] max-w-2xl">
            We analyzed {data.meta.pages} pages, {data.meta.products} products,
            and benchmarked you against 4 category leaders. Here's the snapshot.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-soft text-emerald-brand text-[12.5px] font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          {data.meta.products} products audited
        </div>
      </div>

      {/* Score grid */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {scores.map((s, i) => (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className={`card-premium p-6 relative overflow-hidden ${
              s.highlight ? "ring-1 ring-ink-900/10" : ""
            }`}
          >
            {s.highlight && (
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 100% 0%, ${s.color}, transparent 60%)`,
                }}
              />
            )}
            <div className="relative flex items-start justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.14em] font-semibold" style={{ color: s.color }}>
                  {s.label}
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-heading text-[48px] leading-none tracking-tight text-ink-900 tabular-nums">
                    {s.value}
                  </span>
                  <span className="text-ink-400 text-[14px]">/ 100</span>
                </div>
              </div>
              <ArcMini value={s.value} color={s.color} />
            </div>
            <div className="relative mt-5 h-1 rounded-full bg-ink-100 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${s.value}%` }}
                transition={{ duration: 1, delay: 0.3 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{ background: s.color }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Headline insight + improvement */}
      <div className="mt-10 grid lg:grid-cols-2 gap-4">
        <div className="card-premium p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-brand via-violet-brand to-rose-brand" />
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-indigo-brand">
            <Sparkles className="w-3.5 h-3.5" />
            Top insight
          </div>
          <h3 className="mt-3 font-heading text-[20px] tracking-tight leading-[1.2] text-ink-900">
            {data.headlineInsight.title}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.6] text-ink-600">
            {data.headlineInsight.detail}
          </p>
          <div className="mt-5 flex items-center gap-3 flex-wrap">
            <div className="inline-flex items-center gap-1.5 bg-indigo-soft text-indigo-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              {data.headlineInsight.impact}
            </div>
            <div className="inline-flex items-center gap-1.5 text-[12.5px] text-ink-500">
              <Zap className="w-3.5 h-3.5 text-amber-brand" />
              {data.headlineInsight.effort}
            </div>
          </div>
        </div>

        <div className="card-premium p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-brand via-rose-brand to-violet-brand" />
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-brand">
            <Target className="w-3.5 h-3.5" />
            Ship this week
          </div>
          <h3 className="mt-3 font-heading text-[20px] tracking-tight leading-[1.2] text-ink-900">
            {data.headlineImprovement.title}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.6] text-ink-600">
            {data.headlineImprovement.detail}
          </p>
          <div className="mt-5 inline-flex items-center gap-1.5 bg-amber-soft text-amber-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full">
            ⚡ {data.headlineImprovement.tag}
          </div>
        </div>
      </div>

      {/* Quick nav */}
      <div className="mt-10">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-4">
          Jump into a section
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {QUICK_LINKS.map((q) => (
            <button
              key={q.key}
              onClick={() => onNavigate(q.key as SectionKey)}
              className="text-left bg-white border border-ink-200 rounded-xl p-4 hover:border-ink-400 hover:shadow-card transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="text-[14px] font-medium text-ink-900">{q.label}</div>
                <ArrowRight className="w-3.5 h-3.5 text-ink-400 group-hover:text-ink-900 group-hover:translate-x-0.5 transition" />
              </div>
              <div className="mt-1 text-[12.5px] text-ink-500">{q.hint}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const QUICK_LINKS = [
  { key: "ads", label: "Ad angles", hint: "6 hooks scored by virality" },
  { key: "content", label: "Viral reel scripts", hint: "6 fully-written concepts" },
  { key: "voice", label: "Brand voice rewrite", hint: "Before/after copy lessons" },
  { key: "offers", label: "Offer playbook", hint: "Replace your 20% discount" },
  { key: "flows", label: "Email + SMS flows", hint: "4 fully-scripted sequences" },
  { key: "roadmap", label: "30-day roadmap", hint: "Week-by-week execution" },
];

function ArcMini({ value, color }: { value: number; color: string }) {
  const r = 24;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <svg width={64} height={64} viewBox="0 0 64 64" className="-rotate-90">
      <circle cx={32} cy={32} r={r} stroke="#ECECEF" strokeWidth={5} fill="none" />
      <motion.circle
        cx={32}
        cy={32}
        r={r}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: off }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

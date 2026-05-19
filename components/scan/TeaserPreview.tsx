"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Lock,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Target,
  Zap,
  Mail,
  Eye,
  Layers,
  ShieldCheck,
  Repeat,
} from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { PRICING } from "@/lib/brand";

export function TeaserPreview({ data }: { data: AnalysisPayload }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Top bar with URL info */}
      <div className="border-b border-ink-100 sticky top-0 bg-white/80 backdrop-blur-xl z-30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-brand" />
            <div>
              <div className="text-[12.5px] text-ink-500">Analyzed</div>
              <div className="text-[14px] font-medium text-ink-900">
                {data.meta.url} <span className="text-ink-400 mx-1">·</span>
                <span className="text-ink-500 font-normal">{data.meta.category}</span>
              </div>
            </div>
          </div>
          <Link
            href={`/unlock?url=${encodeURIComponent(data.meta.url)}`}
            className="btn-primary !py-2.5 !px-4 text-[13.5px]"
          >
            Unlock full report
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10 lg:py-14">
        {/* Big reveal */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink-200 bg-white text-[12px] text-ink-600">
            <Sparkles className="w-3.5 h-3.5 text-violet-brand" />
            Free teaser · 4 of 14 insights visible
          </div>
          <h1 className="mt-5 font-heading text-[36px] sm:text-[48px] lg:text-[56px] tracking-[-0.025em] leading-[1.05] text-ink-900 max-w-3xl">
            Here's what we found for{" "}
            <span className="text-gradient">{data.meta.brandName}</span>.
          </h1>
        </motion.div>

        {/* Score grid */}
        <div className="mt-10 grid lg:grid-cols-3 gap-5">
          <BigScoreCard
            label="Brand score"
            value={data.scores.brand}
            color="#4F46E5"
            description="Where your brand sits today on positioning, voice, and presence."
            delay={0.1}
          />
          <BigScoreCard
            label="Opportunity score"
            value={data.scores.opportunity}
            color="#EC4899"
            description="How much upside we found across the 14-point audit."
            delay={0.18}
            highlight
          />
          <BigScoreCard
            label="Conversion score"
            value={data.scores.conversion}
            color="#F59E0B"
            description="How efficiently visitors turn into customers right now."
            delay={0.26}
          />
        </div>

        {/* Key insight + improvement (the only 2 unlocked teasers) */}
        <div className="mt-8 grid lg:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="card-premium p-7 lg:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-brand via-violet-brand to-rose-brand" />
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-indigo-brand">
              <Sparkles className="w-3.5 h-3.5" />
              One key insight
            </div>
            <h3 className="mt-3 font-heading text-[22px] tracking-tight leading-[1.2] text-ink-900">
              {data.headlineInsight.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-ink-600">
              {data.headlineInsight.detail}
            </p>
            <div className="mt-5 flex items-center gap-3 flex-wrap">
              <div className="inline-flex items-center gap-1.5 bg-indigo-soft text-indigo-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" />
                {data.headlineInsight.impact}
              </div>
              <div className="inline-flex items-center gap-1.5 text-[12.5px] text-ink-500">
                <Zap className="w-3.5 h-3.5 text-amber-brand" />
                Effort: {data.headlineInsight.effort}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="card-premium p-7 lg:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-brand via-rose-brand to-violet-brand" />
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-brand">
              <Target className="w-3.5 h-3.5" />
              One improvement to ship this week
            </div>
            <h3 className="mt-3 font-heading text-[22px] tracking-tight leading-[1.2] text-ink-900">
              {data.headlineImprovement.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-ink-600">
              {data.headlineImprovement.detail}
            </p>
            <div className="mt-5 inline-flex items-center gap-1.5 bg-amber-soft text-amber-brand text-[12.5px] font-medium px-3 py-1.5 rounded-full">
              ⚡ {data.headlineImprovement.tag}
            </div>
          </motion.div>
        </div>

        {/* Locked preview grid */}
        <div className="mt-16 lg:mt-20">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
                Full report locked
              </div>
              <h2 className="mt-2 font-heading text-[28px] sm:text-[36px] tracking-[-0.02em] text-ink-900">
                12 more sections · ready to unlock.
              </h2>
            </div>
          </div>

          <div className="relative">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LOCKED_PREVIEWS.map((p, i) => (
                <LockedPreviewCard key={p.title} {...p} delay={i * 0.04} />
              ))}
            </div>

            {/* Gradient fade overlay at bottom */}
            <div className="absolute -bottom-1 left-0 right-0 h-48 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />

            {/* Center CTA */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="pointer-events-auto bg-white border border-ink-200 rounded-2xl shadow-elevated p-6 max-w-md text-center"
              >
                <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-indigo-brand via-violet-brand to-rose-brand flex items-center justify-center shadow-glow">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <h3 className="mt-4 font-heading text-[20px] tracking-tight text-ink-900">
                  Unlock the full growth playbook
                </h3>
                <p className="mt-2 text-[14px] text-ink-600 leading-[1.55]">
                  12 detailed sections · 6 ad angles · viral content scripts · email flows · 30-day roadmap.
                </p>
                <div className="mt-5 flex items-baseline justify-center gap-1.5">
                  <span className="font-heading text-[28px] tracking-tight text-ink-900">
                    ₹{PRICING.starter.priceINR.toLocaleString("en-IN")}
                  </span>
                  <span className="text-ink-400 text-[13px]">one-time · or ${PRICING.starter.priceUSD}</span>
                </div>
                <Link
                  href={`/unlock?url=${encodeURIComponent(data.meta.url)}`}
                  className="mt-5 btn-primary !w-full !block text-center text-[14.5px]"
                >
                  Unlock full report
                </Link>
                <div className="mt-3 text-[11.5px] text-ink-400">
                  7-day refund · GST extra · One-time payment
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BigScoreCard({
  label,
  value,
  color,
  description,
  delay,
  highlight,
}: {
  label: string;
  value: number;
  color: string;
  description: string;
  delay: number;
  highlight?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`card-premium p-7 relative overflow-hidden ${
        highlight ? "ring-1 ring-ink-900/10" : ""
      }`}
    >
      {highlight && (
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            background: `radial-gradient(circle at 100% 0%, ${color}, transparent 60%)`,
          }}
        />
      )}
      <div className="relative flex items-start justify-between">
        <div>
          <div
            className="text-[11px] uppercase tracking-[0.14em] font-semibold"
            style={{ color }}
          >
            {label}
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-heading text-[64px] leading-none tracking-tight text-ink-900 tabular-nums">
              {value}
            </span>
            <span className="text-ink-400 text-[16px]">/ 100</span>
          </div>
        </div>
        <ScoreArcLarge value={value} color={color} />
      </div>
      <p className="relative mt-5 text-[13.5px] leading-[1.55] text-ink-500">
        {description}
      </p>
    </motion.div>
  );
}

function ScoreArcLarge({ value, color }: { value: number; color: string }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <svg width={84} height={84} viewBox="0 0 84 84" className="-rotate-90">
      <circle cx={42} cy={42} r={r} stroke="#ECECEF" strokeWidth={6} fill="none" />
      <motion.circle
        cx={42}
        cy={42}
        r={r}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: off }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

const LOCKED_PREVIEWS = [
  { title: "Competitor intel", icon: Eye, color: "#06B6D4", body: "Minimalist owns ingredient transparency. Foxtale owns creator-led growth. Here's what to steal — and what to avoid." },
  { title: "Brand voice rewrite", icon: Sparkles, color: "#8B5CF6", body: "Before: 'Glow naturally with vitamin C.' After: '12% L-ascorbic acid, visible in 14 days.'" },
  { title: "6 ad angles", icon: Target, color: "#F59E0B", body: "Hook scored 92/100: 'I photographed my face every day for 14 days.'" },
  { title: "10 viral reel scripts", icon: Zap, color: "#EC4899", body: "POV-style hooks, mimic-and-test formats, dermatologist explainers — fully written." },
  { title: "Offer optimization", icon: Layers, color: "#10B981", body: "Replace your 20% off with a 14-day starter ritual. +38% AOV in our projections." },
  { title: "Email + SMS flows", icon: Mail, color: "#06B6D4", body: "Welcome series, cart recovery, post-purchase, winback — every email scripted." },
  { title: "Trust builders", icon: ShieldCheck, color: "#10B981", body: "7 missing trust signals. The first one alone moves conversion 8%." },
  { title: "Retention engine", icon: Repeat, color: "#F59E0B", body: "Refill subscription with skip-not-cancel UX. +24% repeat rate." },
  { title: "30-day roadmap", icon: ArrowRight, color: "#4F46E5", body: "Week 1: Stop the bleed. Week 2: Proof up. Week 3: Bundle and lift. Week 4: Retention engine." },
];

function LockedPreviewCard({
  title,
  icon: Icon,
  color,
  body,
  delay,
}: {
  title: string;
  icon: any;
  color: string;
  body: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="card-premium p-6 relative"
    >
      <div className="flex items-center justify-between">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: `${color}14` }}
        >
          <Icon className="w-4.5 h-4.5" style={{ color, width: 18, height: 18 }} />
        </div>
        <Lock className="w-3.5 h-3.5 text-ink-300" />
      </div>
      <h4 className="mt-4 font-heading text-[16px] tracking-tight text-ink-900">{title}</h4>
      <p className="mt-2 text-[13.5px] leading-[1.55] text-ink-500 locked-blur">
        {body}
      </p>
    </motion.div>
  );
}

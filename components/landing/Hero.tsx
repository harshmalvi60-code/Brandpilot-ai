"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";

export function Hero() {
  const [url, setUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setSubmitting(true);
    // Normalize url and route to scan page with the URL as a param
    const cleaned = url.trim().replace(/^https?:\/\//, "").replace(/\/$/, "");
    router.push(`/scan?url=${encodeURIComponent(cleaned)}`);
  }

  return (
    <section
      id="analyze"
      className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      {/* Background dots */}
      <div className="absolute inset-0 bg-dots opacity-60 pointer-events-none" />
      {/* Soft color washes */}
      <div className="absolute top-20 -left-20 w-[480px] h-[480px] rounded-full bg-indigo-brand/[0.07] blur-3xl pointer-events-none" />
      <div className="absolute top-40 -right-20 w-[520px] h-[520px] rounded-full bg-rose-brand/[0.06] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/80 backdrop-blur px-3 py-1.5 text-[12.5px] text-ink-600 shadow-soft">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-brand opacity-60 animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-brand" />
            </span>
            <span className="font-medium text-ink-900">Now in private beta</span>
            <span className="text-ink-300">·</span>
            <span>Built for D2C founders in India, US, UK, Canada</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-7 text-center font-heading text-[44px] sm:text-[56px] lg:text-[72px] leading-[1.02] tracking-[-0.035em] text-ink-900"
        >
          Your AI co-founder for
          <br />
          <span className="text-gradient-animated">ecommerce growth.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-6 max-w-2xl mx-auto text-center text-[17px] lg:text-[18px] leading-[1.55] text-ink-500"
        >
          Drop your store URL. We analyze your brand, positioning, conversion, ads, and growth —
          and hand you a 30-day playbook in under 90 seconds.
        </motion.p>

        {/* URL input */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleAnalyze}
          className="mt-10 max-w-2xl mx-auto"
        >
          <div className="group relative flex items-center bg-white border border-ink-200 rounded-2xl p-1.5 shadow-card focus-within:shadow-elevated focus-within:border-ink-300 transition-all">
            <div className="pl-4 pr-2 text-ink-400 select-none text-[15px] hidden sm:block">
              https://
            </div>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="yourstore.com"
              className="flex-1 bg-transparent outline-none text-[16px] sm:text-[17px] py-3.5 placeholder:text-ink-400"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary !py-3 !px-5 text-[14.5px] disabled:opacity-60"
            >
              {submitting ? "Analyzing..." : (
                <>
                  Analyze free
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          <div className="mt-3.5 flex items-center justify-center gap-5 text-[12.5px] text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-brand" />
              Free teaser preview
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand" />
              No signup required
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-violet-brand" />
              ~90 second analysis
            </span>
          </div>
        </motion.form>

        {/* Try-it suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-6 flex flex-wrap justify-center gap-2"
        >
          <span className="text-[12.5px] text-ink-400 mr-1 self-center">Try:</span>
          {["lumevera.co", "northwild.co", "atelier-skin.in"].map((demo) => (
            <button
              key={demo}
              onClick={() => setUrl(demo)}
              className="text-[12.5px] px-3 py-1.5 rounded-full border border-ink-200 bg-white hover:border-ink-400 hover:text-ink-900 text-ink-600 transition"
              type="button"
            >
              {demo}
            </button>
          ))}
        </motion.div>

        {/* Hero preview card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 lg:mt-24 max-w-5xl mx-auto"
        >
          <HeroPreviewCard />
        </motion.div>
      </div>
    </section>
  );
}

function HeroPreviewCard() {
  return (
    <div className="relative">
      {/* outer glow */}
      <div className="absolute -inset-4 bg-gradient-to-br from-indigo-brand/10 via-rose-brand/10 to-amber-brand/10 rounded-[36px] blur-2xl pointer-events-none" />

      <div className="relative bg-white border border-ink-200 rounded-3xl shadow-elevated overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-100 bg-white/80">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-ink-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-ink-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-ink-200" />
          </div>
          <div className="mx-auto text-[12px] text-ink-500 font-medium">
            brandpilot.ai · analyzing lumevera.co
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-0">
          {/* Left — scores */}
          <div className="p-6 lg:p-8 border-r border-ink-100 bg-gradient-to-b from-white to-ink-50/40">
            <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
              Brand health
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <div className="font-heading text-[56px] leading-none text-ink-900">72</div>
                <div className="text-[12.5px] text-ink-500 mt-1.5">Brand score · /100</div>
              </div>
              <ScoreArc value={72} color="#4F46E5" />
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <MiniMetric label="Conversion" value={58} color="#EC4899" />
              <MiniMetric label="Trust" value={64} color="#10B981" />
              <MiniMetric label="Content" value={67} color="#F59E0B" />
              <MiniMetric label="Retention" value={49} color="#06B6D4" />
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-[12px] text-emerald-brand bg-emerald-soft px-2.5 py-1 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand" />
              Opportunity score 86 · high
            </div>
          </div>

          {/* Right — insights */}
          <div className="p-6 lg:p-8 space-y-4">
            <InsightRow
              color="#4F46E5"
              tag="Key insight"
              text="Your hero section sells the product, not the transformation."
              lift="+22–34% homepage CTR"
            />
            <InsightRow
              color="#EC4899"
              tag="Conversion"
              text="Variants live below the fold on mobile — kill the scroll-and-bounce."
              lift="+9% PDP → ATC"
            />
            <InsightRow
              color="#F59E0B"
              tag="Ad angle"
              text="Hook: 'I photographed my face every day for 14 days.'"
              lift="Score 92 / 100"
            />
            <InsightRow
              color="#10B981"
              tag="Retention"
              text="Refill subscription with skip-not-cancel UX."
              lift="+24% repeat rate"
            />
            <div className="pt-2 flex items-center justify-between text-[12.5px] text-ink-500">
              <span>+12 more insights in your full report</span>
              <span className="text-ink-900 font-medium">View dashboard →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreArc({ value, color }: { value: number; color: string }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <svg width={80} height={80} viewBox="0 0 80 80" className="-rotate-90">
      <circle cx={40} cy={40} r={r} stroke="#ECECEF" strokeWidth={7} fill="none" />
      <circle
        cx={40}
        cy={40}
        r={r}
        stroke={color}
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={off}
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
    </svg>
  );
}

function MiniMetric({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-xl border border-ink-100 bg-white p-3">
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-ink-500">{label}</span>
        <span className="font-heading text-[16px] text-ink-900">{value}</span>
      </div>
      <div className="mt-2 h-1 rounded-full bg-ink-100 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

function InsightRow({
  color,
  tag,
  text,
  lift,
}: {
  color: string;
  tag: string;
  text: string;
  lift: string;
}) {
  return (
    <div className="flex items-start gap-3 group">
      <span
        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 0 4px ${color}22` }}
      />
      <div className="flex-1">
        <div className="text-[10.5px] uppercase tracking-[0.12em] font-semibold" style={{ color }}>
          {tag}
        </div>
        <div className="mt-0.5 text-[14.5px] text-ink-800 leading-snug">
          {text}
        </div>
        <div className="mt-1 text-[12px] text-ink-500">
          Projected impact · <span className="text-ink-800 font-medium">{lift}</span>
        </div>
      </div>
    </div>
  );
}

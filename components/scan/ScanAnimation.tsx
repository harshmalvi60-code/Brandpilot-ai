"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

const STAGES = [
  { label: "Fetching homepage", detail: "Parsing meta + hero + above-the-fold content" },
  { label: "Scanning product pages", detail: "Reading PDPs, variants, pricing, schemas" },
  { label: "Auditing mobile experience", detail: "LCP, sticky CTA, tap-target sizes" },
  { label: "Analyzing checkout funnel", detail: "Fields, friction, abandonment risk" },
  { label: "Benchmarking against category", detail: "Comparing to top 3 in your niche" },
  { label: "Reading brand voice", detail: "Tone, copy patterns, positioning signals" },
  { label: "Generating ad angles", detail: "Hooks scored by virality potential" },
  { label: "Building content calendar", detail: "Reel and short-form concepts" },
  { label: "Designing offer architecture", detail: "Bundles, upsells, refill paths" },
  { label: "Scripting email + SMS flows", detail: "Welcome, cart, post-purchase, winback" },
  { label: "Calculating opportunity scores", detail: "Brand · conversion · trust · retention" },
  { label: "Assembling your dashboard", detail: "Almost there..." },
];

export function ScanAnimation({
  url,
  onComplete,
}: {
  url: string;
  onComplete: () => void;
}) {
  const [stageIndex, setStageIndex] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stageDuration = 600; // ms per stage
    const total = STAGES.length * stageDuration;

    // advance stages
    const interval = setInterval(() => {
      setStageIndex((s) => {
        if (s >= STAGES.length - 1) {
          clearInterval(interval);
          return s;
        }
        setCompleted((c) => [...c, s]);
        return s + 1;
      });
    }, stageDuration);

    // smooth progress bar
    const start = Date.now();
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, (elapsed / total) * 100);
      setProgress(p);
      if (p >= 100) clearInterval(tick);
    }, 40);

    // finish
    const done = setTimeout(() => {
      setCompleted(STAGES.map((_, i) => i));
      onComplete();
    }, total + 400);

    return () => {
      clearInterval(interval);
      clearInterval(tick);
      clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <div className="relative">
      <div className="flex flex-col items-center text-center">
        {/* Pulsing visualization */}
        <div className="relative w-[260px] h-[260px] flex items-center justify-center">
          {/* outer pulse rings */}
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border border-indigo-brand/30 animate-pulse-ring"
              style={{ animationDelay: `${i * 0.6}s` }}
            />
          ))}

          {/* rotating conic gradient ring */}
          <div className="absolute inset-8 rounded-full p-[2px] conic-gradient">
            <div className="w-full h-full rounded-full bg-white" />
          </div>

          {/* dotted ring */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke="#E2E2E6"
              strokeWidth="1"
              strokeDasharray="2 6"
              className="animate-[spin_60s_linear_infinite]"
              style={{ transformOrigin: "center" }}
            />
          </svg>

          {/* center — URL chip */}
          <div className="relative z-10 bg-white border border-ink-200 rounded-2xl px-4 py-3 shadow-elevated max-w-[200px]">
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
              Scanning
            </div>
            <div className="mt-1 text-[14px] font-medium text-ink-900 truncate">{url}</div>
          </div>
        </div>

        <h1 className="mt-12 font-heading text-[28px] sm:text-[36px] tracking-[-0.025em] text-ink-900 max-w-xl">
          <span className="shimmer-text">{STAGES[stageIndex]?.label}…</span>
        </h1>
        <p className="mt-3 text-[14.5px] text-ink-500 max-w-md">
          {STAGES[stageIndex]?.detail}
        </p>

        {/* Progress bar */}
        <div className="mt-10 w-full max-w-md">
          <div className="h-1 bg-ink-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-brand via-violet-brand to-rose-brand"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[12px] text-ink-500">
            <span>
              Step {Math.min(stageIndex + 1, STAGES.length)} of {STAGES.length}
            </span>
            <span className="tabular-nums">{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Live log feed */}
        <div className="mt-12 w-full max-w-md bg-white border border-ink-200 rounded-2xl p-2 max-h-[200px] overflow-hidden">
          <div className="space-y-1 text-left">
            <AnimatePresence initial={false}>
              {STAGES.slice(0, stageIndex + 1)
                .slice(-5)
                .map((s, i, arr) => {
                  const globalIdx = stageIndex - (arr.length - 1) + i;
                  const isDone = completed.includes(globalIdx);
                  const isActive = globalIdx === stageIndex;
                  return (
                    <motion.div
                      key={globalIdx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg"
                      style={{ background: isActive ? "#F8F8F9" : "transparent" }}
                    >
                      {isDone ? (
                        <div className="w-4 h-4 rounded-full bg-emerald-brand flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      ) : (
                        <Loader2
                          className="w-3.5 h-3.5 text-indigo-brand animate-spin flex-shrink-0"
                          style={{ animationDuration: "0.9s" }}
                        />
                      )}
                      <span
                        className={`text-[12.5px] truncate ${
                          isDone ? "text-ink-500" : "text-ink-900 font-medium"
                        }`}
                      >
                        {s.label}
                      </span>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

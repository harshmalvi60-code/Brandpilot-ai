"use client";

import { motion } from "framer-motion";
import { Film, Flame, Sparkles } from "lucide-react";
import type { AnalysisPayload } from "@/lib/mockData";
import { SectionShell } from "./_shared";

export function ContentSection({ data }: { data: AnalysisPayload }) {
  return (
    <SectionShell
      eyebrow="Viral content ideas"
      title="Six short-form concepts your team can shoot this week."
      description="Each scored on virality potential. We've matched formats to your category's strongest-performing patterns on Reels and Shorts."
      accent="#EC4899"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.contentIdeas.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="card-premium p-6 flex flex-col"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-9 h-9 rounded-lg bg-rose-soft flex items-center justify-center">
                <Film className="w-4 h-4 text-rose-brand" />
              </div>
              <ViralityScore score={c.viralityScore} />
            </div>

            <h3 className="mt-5 font-heading text-[16px] tracking-tight text-ink-900 leading-snug min-h-[3rem]">
              {c.title}
            </h3>

            <div className="mt-3 text-[12px] text-ink-500 inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-violet-brand" />
              {c.format}
            </div>

            <div className="mt-4 pt-4 border-t border-ink-100 text-[12.5px] text-ink-600 leading-[1.55]">
              <span className="font-medium text-ink-700">Why this works: </span>
              {c.why}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 card-premium p-6 bg-gradient-to-br from-rose-soft/40 to-amber-soft/30 border-rose-brand/10">
        <div className="flex items-start gap-3">
          <Flame className="w-5 h-5 text-rose-brand flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-heading text-[15.5px] tracking-tight text-ink-900">
              Run these 6 over the next 21 days
            </div>
            <p className="mt-1.5 text-[13px] text-ink-600 leading-[1.55]">
              Two per week. Pair each post with a 24-hour story arc and pin the top performer.
              Track save-rate, not likes — saves predict purchase intent in your category.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function ViralityScore({ score }: { score: number }) {
  const color = score >= 88 ? "#EC4899" : score >= 82 ? "#F59E0B" : "#6C6C75";
  return (
    <div className="text-right">
      <div className="text-[10px] uppercase tracking-[0.12em] text-ink-400 font-semibold">
        Viral score
      </div>
      <div className="font-heading text-[18px] tabular-nums leading-none mt-0.5" style={{ color }}>
        {score}
      </div>
    </div>
  );
}

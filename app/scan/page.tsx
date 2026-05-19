"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ScanAnimation } from "@/components/scan/ScanAnimation";
import { TeaserPreview } from "@/components/scan/TeaserPreview";
import { getMockAnalysis, type AnalysisPayload } from "@/lib/mockData";
import { Logo } from "@/components/landing/Logo";
import Link from "next/link";
import { BRAND } from "@/lib/brand";

function ScanInner() {
  const params = useSearchParams();
  const url = params.get("url") || "lumevera.co";

  const [data, setData] = useState<AnalysisPayload | null>(null);

  function handleComplete() {
    setData(getMockAnalysis(url));
  }

  return (
    <main className="min-h-screen bg-white">
      {!data && (
        <header className="border-b border-ink-100">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
              <span className="text-[15px] font-heading font-semibold tracking-tight text-ink-900">
                {BRAND.name}
                <span className="ml-1 text-ink-400 font-medium">{BRAND.suffix}</span>
              </span>
            </Link>
            <Link href="/" className="text-[13.5px] text-ink-500 hover:text-ink-900">
              Cancel
            </Link>
          </div>
        </header>
      )}

      <AnimatePresence mode="wait">
        {!data ? (
          <motion.div
            key="scan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6 bg-dots"
          >
            <ScanAnimation url={url} onComplete={handleComplete} />
          </motion.div>
        ) : (
          <motion.div
            key="teaser"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TeaserPreview data={data} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function ScanPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-ink-500">Loading…</div>
        </div>
      }
    >
      <ScanInner />
    </Suspense>
  );
}

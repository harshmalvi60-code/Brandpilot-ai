"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getMockAnalysis } from "@/lib/mockData";

function DashboardInner() {
  const params = useSearchParams();
  const url = params.get("url") || "lumevera.co";
  const data = getMockAnalysis(url);
  return <DashboardShell data={data} />;
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-ink-50/30">
          <div className="text-ink-500 text-sm">Loading dashboard…</div>
        </div>
      }
    >
      <DashboardInner />
    </Suspense>
  );
}

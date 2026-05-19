"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Activity,
  Zap,
  Compass,
  Eye,
  MessageSquareQuote,
  Megaphone,
  Film,
  BadgeDollarSign,
  Package,
  Mail,
  Layers,
  ShieldCheck,
  Repeat,
  Map,
  Download,
  Search,
  Bell,
} from "lucide-react";
import { Logo } from "@/components/landing/Logo";
import { BRAND } from "@/lib/brand";
import type { AnalysisPayload } from "@/lib/mockData";

import { OverviewSection } from "./sections/Overview";
import { WebsiteAuditSection } from "./sections/WebsiteAudit";
import { ConversionSection } from "./sections/Conversion";
import { PositioningSection } from "./sections/Positioning";
import { CompetitorsSection } from "./sections/Competitors";
import { VoiceSection } from "./sections/Voice";
import { AdAnglesSection } from "./sections/AdAngles";
import { ContentSection } from "./sections/Content";
import { OffersSection } from "./sections/Offers";
import { UpsellsSection } from "./sections/Upsells";
import { FlowsSection } from "./sections/Flows";
import { LandingSection } from "./sections/Landing";
import { TrustSection } from "./sections/Trust";
import { RetentionSection } from "./sections/Retention";
import { RoadmapSection } from "./sections/Roadmap";

type SectionKey =
  | "overview"
  | "website"
  | "conversion"
  | "positioning"
  | "competitors"
  | "voice"
  | "ads"
  | "content"
  | "offers"
  | "upsells"
  | "flows"
  | "landing"
  | "trust"
  | "retention"
  | "roadmap";

const NAV: { key: SectionKey; label: string; icon: any; color: string }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard, color: "#4F46E5" },
  { key: "website", label: "Website audit", icon: Activity, color: "#8B5CF6" },
  { key: "conversion", label: "Conversion", icon: Zap, color: "#EC4899" },
  { key: "positioning", label: "Positioning", icon: Compass, color: "#EC4899" },
  { key: "competitors", label: "Competitors", icon: Eye, color: "#06B6D4" },
  { key: "voice", label: "Brand voice", icon: MessageSquareQuote, color: "#06B6D4" },
  { key: "ads", label: "Ad angles", icon: Megaphone, color: "#F59E0B" },
  { key: "content", label: "Content ideas", icon: Film, color: "#EC4899" },
  { key: "offers", label: "Offers", icon: BadgeDollarSign, color: "#10B981" },
  { key: "upsells", label: "Upsells & bundles", icon: Package, color: "#8B5CF6" },
  { key: "flows", label: "Email & SMS flows", icon: Mail, color: "#06B6D4" },
  { key: "landing", label: "Landing fixes", icon: Layers, color: "#4F46E5" },
  { key: "trust", label: "Trust builders", icon: ShieldCheck, color: "#10B981" },
  { key: "retention", label: "Retention", icon: Repeat, color: "#F59E0B" },
  { key: "roadmap", label: "30-day roadmap", icon: Map, color: "#4F46E5" },
];

export function DashboardShell({ data }: { data: AnalysisPayload }) {
  const [active, setActive] = useState<SectionKey>("overview");

  return (
    <div className="min-h-screen bg-ink-50/30 text-ink-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-ink-100">
        <div className="px-5 lg:px-7 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Logo size={26} />
              <span className="hidden sm:inline text-[14.5px] font-heading font-semibold tracking-tight text-ink-900">
                {BRAND.name}
                <span className="ml-1 text-ink-400 font-medium">{BRAND.suffix}</span>
              </span>
            </Link>
            <span className="hidden md:block w-px h-5 bg-ink-200 mx-1" />
            <div className="hidden md:flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-indigo-brand via-violet-brand to-rose-brand text-white flex items-center justify-center text-[11px] font-heading font-bold">
                {data.meta.brandName.charAt(0)}
              </div>
              <div>
                <div className="text-[13.5px] font-medium text-ink-900 leading-tight">{data.meta.brandName}</div>
                <div className="text-[11px] text-ink-500 leading-tight">{data.meta.url}</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 flex-1 max-w-md">
            <div className="flex-1 flex items-center gap-2 bg-ink-50 rounded-lg px-3 py-2 border border-transparent hover:border-ink-200 transition">
              <Search className="w-3.5 h-3.5 text-ink-400" />
              <input
                placeholder="Search insights, sections, recommendations…"
                className="bg-transparent text-[13px] outline-none flex-1 placeholder:text-ink-400"
              />
              <span className="text-[10.5px] text-ink-400 border border-ink-200 rounded px-1.5 py-0.5">⌘K</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-lg hover:bg-ink-50 flex items-center justify-center transition">
              <Bell className="w-4 h-4 text-ink-600" />
            </button>
            <button className="hidden sm:inline-flex btn-secondary !py-2 !px-3 text-[12.5px]">
              <Download className="w-3.5 h-3.5" />
              Export PDF
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-brand to-rose-brand flex items-center justify-center text-white text-[12px] font-semibold">
              H
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-[252px] flex-shrink-0 sticky top-16 self-start h-[calc(100vh-4rem)] overflow-y-auto border-r border-ink-100 bg-white/40">
          <div className="px-3 py-5">
            <div className="px-3 text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold mb-3">
              Growth report
            </div>
            <nav className="space-y-0.5">
              {NAV.map((n) => {
                const isActive = active === n.key;
                return (
                  <button
                    key={n.key}
                    onClick={() => setActive(n.key)}
                    className={`group w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[13.5px] transition-all ${
                      isActive
                        ? "bg-ink-900 text-white"
                        : "text-ink-600 hover:text-ink-900 hover:bg-ink-50"
                    }`}
                  >
                    <n.icon
                      className="w-4 h-4 flex-shrink-0"
                      style={{
                        color: isActive ? "#fff" : n.color,
                      }}
                    />
                    <span className="flex-1 truncate">{n.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 mx-3 p-4 rounded-2xl bg-gradient-to-br from-ink-900 to-ink-700 text-white">
              <div className="text-[11px] uppercase tracking-[0.14em] text-white/60 font-semibold">
                Pro tip
              </div>
              <div className="mt-2 text-[13.5px] leading-snug">
                Re-scan after each change to see how your scores move.
              </div>
              <button className="mt-3 text-[12px] text-white/80 hover:text-white">
                Re-scan now →
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile section selector */}
        <div className="lg:hidden sticky top-16 z-20 bg-white border-b border-ink-100 overflow-x-auto no-scrollbar">
          <div className="flex gap-1 px-4 py-2 min-w-max">
            {NAV.map((n) => {
              const isActive = active === n.key;
              return (
                <button
                  key={n.key}
                  onClick={() => setActive(n.key)}
                  className={`px-3 py-1.5 rounded-full text-[12.5px] whitespace-nowrap transition ${
                    isActive
                      ? "bg-ink-900 text-white"
                      : "bg-ink-50 text-ink-600"
                  }`}
                >
                  {n.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="px-5 lg:px-10 py-8 lg:py-10 max-w-5xl"
          >
            {active === "overview" && <OverviewSection data={data} onNavigate={setActive} />}
            {active === "website" && <WebsiteAuditSection data={data} />}
            {active === "conversion" && <ConversionSection data={data} />}
            {active === "positioning" && <PositioningSection data={data} />}
            {active === "competitors" && <CompetitorsSection data={data} />}
            {active === "voice" && <VoiceSection data={data} />}
            {active === "ads" && <AdAnglesSection data={data} />}
            {active === "content" && <ContentSection data={data} />}
            {active === "offers" && <OffersSection data={data} />}
            {active === "upsells" && <UpsellsSection data={data} />}
            {active === "flows" && <FlowsSection data={data} />}
            {active === "landing" && <LandingSection data={data} />}
            {active === "trust" && <TrustSection data={data} />}
            {active === "retention" && <RetentionSection data={data} />}
            {active === "roadmap" && <RoadmapSection data={data} />}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export type { SectionKey };

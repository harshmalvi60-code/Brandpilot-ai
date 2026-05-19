"use client";

import { ReactNode } from "react";

export function SectionShell({
  eyebrow,
  title,
  description,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div
        className="text-[11px] uppercase tracking-[0.14em] font-semibold"
        style={{ color: accent }}
      >
        {eyebrow}
      </div>
      <h1 className="mt-2.5 font-heading text-[32px] sm:text-[40px] lg:text-[44px] tracking-[-0.025em] leading-[1.05] text-ink-900">
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-[15.5px] lg:text-[16px] text-ink-500 leading-[1.6] max-w-3xl">
          {description}
        </p>
      )}
      <div className="mt-10">{children}</div>
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: "ok" | "warn" | "fail" | "partial" | "missing";
}) {
  const map = {
    ok: { color: "#10B981", bg: "#E6FBF3", label: "Healthy" },
    warn: { color: "#F59E0B", bg: "#FFF6E5", label: "Needs work" },
    fail: { color: "#EC4899", bg: "#FFEBF4", label: "Critical" },
    partial: { color: "#F59E0B", bg: "#FFF6E5", label: "Partial" },
    missing: { color: "#EC4899", bg: "#FFEBF4", label: "Missing" },
  } as const;
  const c = map[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full"
      style={{ color: c.color, background: c.bg }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.color }} />
      {c.label}
    </span>
  );
}

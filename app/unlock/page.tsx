"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Lock, Shield, Sparkles } from "lucide-react";
import { Logo } from "@/components/landing/Logo";
import { BRAND, PRICING } from "@/lib/brand";

function UnlockInner() {
  const router = useRouter();
  const params = useSearchParams();
  const url = params.get("url") || "lumevera.co";
  const [tier, setTier] = useState<"starter" | "pro">("starter");
  const [processing, setProcessing] = useState(false);

  // Modular payment handler. To wire Razorpay:
  //   1. Replace this block with: window.location.href = PRICING[tier].razorpayLink
  //   2. Set redirect_url on the Razorpay payment link to:
  //      https://YOUR_DOMAIN/dashboard?url=ENCODED_URL&unlocked=1
  function handlePay() {
    setProcessing(true);
    // Demo flow: simulate payment, route to dashboard
    setTimeout(() => {
      router.push(`/dashboard?url=${encodeURIComponent(url)}&unlocked=1`);
    }, 1400);
  }

  const selected = PRICING[tier];

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-ink-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
            <span className="text-[15px] font-heading font-semibold tracking-tight text-ink-900">
              {BRAND.name}
              <span className="ml-1 text-ink-400 font-medium">{BRAND.suffix}</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 text-[12.5px] text-ink-500">
            <Shield className="w-3.5 h-3.5" />
            Secure checkout · Razorpay
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 lg:px-10 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
            Almost there
          </div>
          <h1 className="mt-3 font-heading text-[36px] lg:text-[44px] tracking-[-0.025em] leading-[1.1] text-ink-900">
            Unlock the full growth playbook
            <br />
            <span className="text-ink-500">for {url}.</span>
          </h1>
        </motion.div>

        <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6">
          {/* Plan selector */}
          <div className="space-y-3">
            <PlanCard
              active={tier === "starter"}
              onClick={() => setTier("starter")}
              name={PRICING.starter.name}
              priceINR={PRICING.starter.priceINR}
              priceUSD={PRICING.starter.priceUSD}
              cadence="one-time"
              description={PRICING.starter.description}
              accent="#4F46E5"
              soft="#EEF0FF"
            />
            <PlanCard
              active={tier === "pro"}
              onClick={() => setTier("pro")}
              name={PRICING.pro.name}
              priceINR={PRICING.pro.priceINR}
              priceUSD={PRICING.pro.priceUSD}
              cadence="per month"
              description={PRICING.pro.description}
              accent="#EC4899"
              soft="#FFEBF4"
              badge="Best value"
            />

            <div className="text-[11.5px] text-ink-400 mt-4 px-1">
              Plans on the pricing page lead to the same checkout. Switch any time within 7 days for a full refund.
            </div>
          </div>

          {/* Order summary */}
          <div className="card-premium p-7 lg:p-8 h-fit sticky top-8">
            <div className="text-[11px] uppercase tracking-[0.14em] text-ink-400 font-semibold">
              Order summary
            </div>

            <div className="mt-5 flex items-center justify-between pb-4 border-b border-ink-100">
              <div>
                <div className="text-[14.5px] font-medium text-ink-900">{selected.name}</div>
                <div className="text-[12.5px] text-ink-500">{url}</div>
              </div>
              <div className="font-heading text-[18px] tabular-nums text-ink-900">
                ₹{selected.priceINR.toLocaleString("en-IN")}
              </div>
            </div>

            <div className="mt-4 space-y-2 text-[13.5px]">
              <Row label="Subtotal" value={`₹${selected.priceINR.toLocaleString("en-IN")}`} />
              <Row label="GST (18%)" value={`₹${Math.round(selected.priceINR * 0.18).toLocaleString("en-IN")}`} />
            </div>

            <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between">
              <span className="text-[14px] text-ink-700">Total</span>
              <span className="font-heading text-[24px] text-ink-900 tabular-nums">
                ₹{Math.round(selected.priceINR * 1.18).toLocaleString("en-IN")}
              </span>
            </div>

            <button
              onClick={handlePay}
              disabled={processing}
              className="mt-6 btn-primary !w-full text-[15px] !py-3.5 disabled:opacity-70 disabled:cursor-wait"
            >
              {processing ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  Redirecting…
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Pay & unlock
                </>
              )}
            </button>

            <div className="mt-3 text-center text-[11.5px] text-ink-400">
              You'll be redirected to Razorpay. Returns here after payment.
            </div>

            <div className="mt-6 pt-6 border-t border-ink-100 space-y-2">
              {[
                "Instant access — no waiting",
                "7-day no-questions refund",
                "Re-scan free for 30 days",
              ].map((t) => (
                <div key={t} className="flex items-start gap-2 text-[12.5px] text-ink-600">
                  <Check className="w-3.5 h-3.5 mt-0.5 text-emerald-brand flex-shrink-0" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-[12.5px] text-ink-400 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-violet-brand" />
          <span>
            Demo mode — click "Pay & unlock" to skip straight to the dashboard.
          </span>
        </div>
      </div>
    </main>
  );
}

function PlanCard({
  active,
  onClick,
  name,
  priceINR,
  priceUSD,
  cadence,
  description,
  accent,
  soft,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  name: string;
  priceINR: number;
  priceUSD: number;
  cadence: string;
  description: string;
  accent: string;
  soft: string;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-2xl border p-5 transition-all bg-white ${
        active
          ? "border-ink-900 shadow-card ring-1 ring-ink-900"
          : "border-ink-200 hover:border-ink-400"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
              active ? "border-ink-900" : "border-ink-300"
            }`}
          >
            {active && <span className="w-2.5 h-2.5 rounded-full bg-ink-900" />}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <div className="text-[15px] font-heading font-semibold text-ink-900">{name}</div>
              {badge && (
                <span
                  className="text-[10.5px] uppercase tracking-[0.1em] font-semibold px-1.5 py-0.5 rounded"
                  style={{ background: soft, color: accent }}
                >
                  {badge}
                </span>
              )}
            </div>
            <div className="text-[12.5px] text-ink-500 mt-0.5 max-w-md">{description}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-heading text-[20px] tracking-tight text-ink-900 tabular-nums">
            ₹{priceINR.toLocaleString("en-IN")}
          </div>
          <div className="text-[11.5px] text-ink-400">
            {cadence} · ${priceUSD}
          </div>
        </div>
      </div>
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-500">{label}</span>
      <span className="text-ink-800 tabular-nums">{value}</span>
    </div>
  );
}

export default function UnlockPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
      <UnlockInner />
    </Suspense>
  );
}

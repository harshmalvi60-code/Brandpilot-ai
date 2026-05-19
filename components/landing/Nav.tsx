"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { Logo } from "./Logo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/80 border-b border-ink-100"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Logo />
          <span className="text-[15px] font-heading font-semibold tracking-tight text-ink-900">
            {BRAND.name}
            <span className="ml-1 text-ink-400 font-medium">{BRAND.suffix}</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-ink-600">
          <a href="#how" className="hover:text-ink-900 transition">How it works</a>
          <a href="#features" className="hover:text-ink-900 transition">What you get</a>
          <a href="#pricing" className="hover:text-ink-900 transition">Pricing</a>
          <Link href="/dashboard" className="hover:text-ink-900 transition">Live demo</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="hidden sm:inline-flex text-sm text-ink-600 hover:text-ink-900 transition">
            Sign in
          </Link>
          <a
            href="#analyze"
            className="btn-primary text-sm py-2.5 px-4"
          >
            Analyze my store
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

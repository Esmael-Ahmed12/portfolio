"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, FileCode2, TrendingUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

function formatEatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function TelemetryStrip() {
  const prefersReduced = useReducedMotion();
  const [timeText, setTimeText] = useState<string>("--:--:--");
  const [counts, setCounts] = useState<{ citations: number; reviews: number }>({
    citations: 526,
    reviews: 71,
  });

  useEffect(() => {
    // Schedule first update asynchronously to avoid sync setState-in-effect warnings
    // and ensure zero SSR/client hydration mismatch.
    const initialTick = window.setTimeout(() => {
      setTimeText(formatEatTime(new Date()));
    }, 0);
    const clockInterval = window.setInterval(() => {
      setTimeText(formatEatTime(new Date()));
    }, 1000);

    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(clockInterval);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    const duration = 900;
    let rafId = 0;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Crisp ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts({
        citations: Math.round(526 * eased),
        reviews: Math.round(71 * eased),
      });
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const startTimeout = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(step);
    }, 180);

    return () => {
      window.clearTimeout(startTimeout);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <div
      aria-label="System telemetry and status"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0 lg:flex lg:items-center lg:justify-between lg:divide-x lg:divide-[#E2E8F0]">
          {/* Production Status */}
          <div className="flex items-center gap-2.5 py-3 pr-4 font-mono text-[11.5px] text-[#334155]">
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="telemetry-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60"
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            <span className="font-medium text-[#0F172A]">
              4/4 Production Systems Live
            </span>
          </div>

          {/* Local Time (EAT) */}
          <div className="flex items-center gap-2 py-3 font-mono text-[11.5px] text-[#475569] sm:border-l sm:border-[#E2E8F0] sm:pl-4 lg:px-4">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
            <span className="tabular-nums text-[#0F172A]" suppressHydrationWarning>
              {timeText}
            </span>
            <span>EAT (UTC+3) · Kombolcha, ET</span>
          </div>

          {/* Scholarly Impact */}
          <div className="flex items-center gap-2 py-3 font-mono text-[11.5px] text-[#475569] sm:border-t sm:border-[#E2E8F0] sm:pr-4 lg:border-t-0 lg:px-4">
            <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
            <span className="tabular-nums">
              <strong className="font-semibold text-[#0F172A]">
                {counts.citations}+
              </strong>{" "}
              Citations ·{" "}
              <strong className="font-semibold text-[#0F172A]">
                {counts.reviews}+
              </strong>{" "}
              Peer Reviews
            </span>
          </div>

          {/* Auto-Compiled CV Pipeline */}
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-2 py-3 font-mono text-[11.5px] text-[#475569] transition-colors hover:text-[#0F172A] sm:border-l sm:border-t sm:border-[#E2E8F0] sm:pl-4 lg:justify-start lg:border-t-0 lg:pl-4"
          >
            <span className="flex items-center gap-2 truncate">
              <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#64748B] group-hover:text-[#0F172A]" />
              <span className="truncate">
                LaTeX CV · Auto-Compiled via GitHub Actions
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#64748B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F172A]" />
          </a>
        </div>
      </div>
    </div>
  );
}

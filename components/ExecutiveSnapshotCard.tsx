"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { BrandMonogram } from "@/components/BrandMonogram";
import { SpotlightCard } from "@/components/SpotlightCard";

function formatEatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function ExecutiveSnapshotCard() {
  const [timeText, setTimeText] = useState<string>("--:--:--");
  const [avatarLoaded, setAvatarLoaded] = useState<boolean>(false);
  const [avatarError, setAvatarError] = useState<boolean>(false);

  useEffect(() => {
    const initialTick = window.setTimeout(() => {
      setTimeText(formatEatTime(new Date()));
    }, 0);
    const interval = window.setInterval(() => {
      setTimeText(formatEatTime(new Date()));
    }, 1000);

    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <SpotlightCard className="shadow-[0_2px_12px_rgba(15,23,42,0.04)]">
      <aside
        aria-label="Executive snapshot"
        className="flex flex-col p-5 sm:p-6"
      >
        {/* Header with Circular Avatar & Identity */}
        <div className="flex items-center gap-3.5">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#E2E8F0] bg-[#F8FAFC]">
            {/* Always-ready geometric EA monogram fallback */}
            <div className="flex h-full w-full items-center justify-center">
              <BrandMonogram size={42} withSurface={false} />
            </div>

            {/* Drop a portrait into public/images/avatar.jpg to activate automatically */}
            {!avatarError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/images/avatar.jpg"
                alt={PROFILE.name}
                onLoad={() => setAvatarLoaded(true)}
                onError={() => setAvatarError(true)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  avatarLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null}
          </div>

          <div className="min-w-0">
            <div className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#64748B]">
              Executive Snapshot
            </div>
            <div className="mt-0.5 truncate text-[15px] font-semibold tracking-[-0.015em] text-[#0F172A]">
              {PROFILE.shortName}
            </div>
            <div className="truncate text-[12px] text-[#475569]">
              KIoT · Wollo University
            </div>
          </div>
        </div>

        {/* Status & Telemetry Rows */}
        <div className="mt-5 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
          {/* Live Status */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium text-[#0F172A]">
              <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="telemetry-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60"
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              4/4 Production Systems Live
            </span>
          </div>

          {/* Local Time */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-[11.5px]">
            <span className="inline-flex items-center gap-1.5 text-[#64748B]">
              <Clock className="h-3.5 w-3.5" />
              <span>Kombolcha</span>
            </span>
            <span
              className="tabular-nums font-medium text-[#0F172A]"
              suppressHydrationWarning
            >
              {timeText} EAT (UTC+3)
            </span>
          </div>

          {/* Latest Milestone Badge */}
          <div className="px-3.5 py-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
              <Sparkles className="h-3 w-3 text-[#0F172A]" />
              <span>Latest Milestone</span>
            </div>
            <div className="mt-1 inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-[11px] font-semibold text-[#0F172A]">
              ACL 2027 · Sing Me Amharic LLM
            </div>
          </div>
        </div>

        {/* Auto-Compiled CV Link */}
        <a
          href={PROFILE.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="no-print group mt-4 flex h-9 items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-3.5 font-mono text-[11.5px] font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
        >
          <span>Auto-Compiled LaTeX CV</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F172A]" />
        </a>
      </aside>
    </SpotlightCard>
  );
}

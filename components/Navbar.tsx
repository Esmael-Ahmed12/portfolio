"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDownToLine,
  ChevronRight,
  Copy,
  Menu,
  Search,
  X,
} from "lucide-react";
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { BrandMonogram } from "@/components/BrandMonogram";
import { SocialBrandIcon } from "@/components/SocialBrandIcon";

interface NavbarProps {
  onOpenPalette: () => void;
  onCopyEmail: () => void;
}

const NAV_META: Record<string, { index: string; subtitle: string }> = {
  systems: { index: "01", subtitle: "Production web & mobile apps" },
  research: { index: "02", subtitle: "Impact, publications & BibTeX" },
  leadership: { index: "03", subtitle: "App Factory Academy & tracks" },
  stack: { index: "04", subtitle: "Languages, AI & cloud matrix" },
  contact: { index: "05", subtitle: "Engineering & research channels" },
};

export function Navbar({ onOpenPalette, onCopyEmail }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0]/85 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Brand (Monogram + Name only) */}
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#0F172A] transition-opacity hover:opacity-90"
          >
            <BrandMonogram size={28} />
            <span className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.015em]">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Zone 2: Centered Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-[13.5px] font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Desktop / Tablet Quick Jump */}
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hidden h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-[12.5px] font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] hover:text-[#0F172A] md:inline-flex"
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
              <span className="hidden whitespace-nowrap xl:inline">Quick jump</span>
              <kbd className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[#475569]">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Quick Jump (single clean Search icon) */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              aria-label="Open command palette"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] transition-colors hover:bg-slate-50 md:hidden"
            >
              <Search className="h-4 w-4 text-[#475569]" />
            </button>

            {/* Primary Download CV */}
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F172A] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1E293B] sm:inline-flex"
            >
              <ArrowDownToLine className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">Download CV</span>
            </a>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] transition-colors hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Slide-Over Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="no-print fixed inset-0 z-50 lg:hidden">
            {/* Full-viewport dimmed backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-slate-900/25 backdrop-blur-[3px]"
            />

            {/* Elevated Right-Hand Drawer */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="fixed inset-y-0 right-0 flex h-dvh w-[84vw] max-w-[340px] flex-col border-l border-[#E2E8F0] bg-white shadow-[-20px_0_60px_rgba(15,23,42,0.14)]"
            >
              {/* Drawer Header */}
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E8F0] px-5">
                <a
                  href="#top"
                  onClick={() => setMobileOpen(false)}
                  className="group flex min-w-0 items-center gap-2.5"
                >
                  <BrandMonogram size={30} />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                      {PROFILE.shortName}
                    </div>
                    <div className="truncate font-mono text-[10.5px] text-[#64748B]">
                      KIoT · Wollo University
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Compact Status Pill Bar */}
              <div className="shrink-0 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5">
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                    <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="telemetry-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60"
                      />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                    </span>
                    4/4 Systems Live
                  </span>
                  <span className="text-[#64748B]">EAT · UTC+3</span>
                </div>
              </div>

              {/* Scrollable Numbered Navigation List */}
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-3 py-4"
              >
                <div className="mb-2 px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#64748B]">
                  Navigation
                </div>
                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item, idx) => {
                    const meta = NAV_META[item.id] ?? {
                      index: `0${idx + 1}`,
                      subtitle: "",
                    };
                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: 0.04 + idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex min-h-[54px] items-center justify-between rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC] active:bg-[#F1F5F9]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[10.5px] font-semibold text-[#475569] transition-colors group-hover:border-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white">
                            {meta.index}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                              {item.label}
                            </div>
                            {meta.subtitle ? (
                              <div className="truncate text-[11.5px] text-[#64748B]">
                                {meta.subtitle}
                              </div>
                            ) : null}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F172A]" />
                      </motion.a>
                    );
                  })}
                </div>
              </nav>

              {/* Pinned Bottom Action Footer */}
              <div className="shrink-0 space-y-3 border-t border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] text-[13.5px] font-medium text-white shadow-[0_1px_3px_rgba(15,23,42,0.12)] transition-colors hover:bg-[#1E293B]"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  <span>Download CV (PDF)</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onCopyEmail();
                    }}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
                  >
                    <Copy className="h-3.5 w-3.5 text-[#64748B]" />
                    <span>Copy Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenPalette();
                    }}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
                  >
                    <Search className="h-3.5 w-3.5 text-[#64748B]" />
                    <span>Quick Jump</span>
                  </button>
                </div>

                {/* Social Icon Row */}
                <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                    Profiles
                  </span>
                  <div className="flex items-center gap-1.5">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={social.label}
                        aria-label={social.label}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
                      >
                        <SocialBrandIcon id={social.id} className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

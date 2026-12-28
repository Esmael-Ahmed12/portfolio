"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  Copy,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  MapPin,
} from "lucide-react";
import {
  HERO_METRICS,
  LEADERSHIP_INFO,
  PRODUCTION_SYSTEMS,
  PROFILE,
  PUBLIC_ARTIFACTS,
  SOCIAL_LINKS,
  STACK_GROUPS,
  type ProductionSystem,
  type Publication,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { SocialBrandIcon } from "@/components/SocialBrandIcon";
import { ExecutiveSnapshotCard } from "@/components/ExecutiveSnapshotCard";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TelemetryStrip } from "@/components/TelemetryStrip";
import { SpotlightCard } from "@/components/SpotlightCard";
import { CommandPalette } from "@/components/CommandPalette";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { ResearchBento } from "@/components/ResearchBento";
import { PublicationsExplorer } from "@/components/PublicationsExplorer";
import { Toast, type ToastMessage } from "@/components/Toast";

const sectionReveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
};

const scholarUrl =
  SOCIAL_LINKS.find((s) => s.id === "scholar")?.href ?? "https://scholar.google.com";
const orcidUrl =
  SOCIAL_LINKS.find((s) => s.id === "orcid")?.href ?? "https://orcid.org";

export function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProductionSystem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const toastIdRef = useRef(0);

  const showToast = useCallback((message: string, tone: "success" | "info" = "success") => {
    toastIdRef.current += 1;
    setToast({ id: toastIdRef.current, message, tone });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      showToast(`Copied ${PROFILE.email} to clipboard`);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false);
      }, 2200);
    } catch {
      showToast(`Email: ${PROFILE.email}`, "info");
    }
  }, [showToast]);

  const handleCopyBibtex = useCallback(
    async (publication: Publication) => {
      try {
        await navigator.clipboard.writeText(publication.bibtex);
        showToast(`Copied BibTeX · ${publication.venueShort} ${publication.year}`);
      } catch {
        showToast(`Could not access clipboard for BibTeX`, "info");
      }
    },
    [showToast]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSelectedProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white text-[#0F172A]">
        <ScrollProgress />
        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          onCopyEmail={handleCopyEmail}
        />

        <main>
          {/* ───────────────────────── HERO ───────────────────────── */}
          <section className="relative overflow-hidden border-b border-[#E2E8F0]">
            {/* Subtle architectural grid fading into pure white */}
            <div
              aria-hidden="true"
              className="arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_45%,transparent_100%)]"
            />

            <div className="relative mx-auto max-w-[1120px] px-5 pb-10 pt-10 sm:px-8 sm:pb-10 sm:pt-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
                {/* Left Column: Core Identity & CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0"
                >
                  {/* Availability Pill */}
                  <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1.5 text-xs font-medium leading-snug text-[#334155] shadow-[0_1px_2px_rgba(15,23,42,0.04)] whitespace-normal">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span className="sm:hidden">Open to Engineering &amp; AI Research</span>
                    <span className="hidden sm:inline">{PROFILE.availability}</span>
                  </div>

                  {/* H1 */}
                  <h1 className="mt-5 text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0F172A] sm:text-[52px]">
                    {PROFILE.name}
                  </h1>

                  {/* Role line */}
                  <p className="mt-3 font-mono text-[12px] font-medium tracking-[-0.01em] text-[#475569] sm:text-[13px]">
                    {PROFILE.title}
                  </p>

                  {/* Executive Bio */}
                  <p className="mt-4 max-w-[640px] text-[15.5px] leading-[1.68] text-[#475569] sm:text-[16.5px]">
                    Lecturer in Information Systems at Kombolcha Institute of Technology
                    (KIoT), Wollo University, Ethiopia. I architect and deploy production
                    web and mobile platforms while leading{" "}
                    <strong className="font-semibold text-[#0F172A]">
                      App Factory Academy
                    </strong>
                    —originally launched by Wollo University with Tulane University and
                    Microsoft 4Afrika, and now powered by strategic partner{" "}
                    <strong className="font-semibold text-[#0F172A]">DEMERA</strong>.
                  </p>

                  {/* Location & Institutional Metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5" />
                      Wollo University (KIoT)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {PROFILE.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px]">
                      <Mail className="h-3.5 w-3.5" />
                      {PROFILE.email}
                    </span>
                  </div>

                  {/* Primary CTAs (de-duplicated from Navbar) */}
                  <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#systems"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F172A] px-4.5 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.1)] transition-all hover:bg-[#1E293B] active:scale-[0.99]"
                    >
                      <span>Explore Systems</span>
                      <ArrowDown className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-[13.5px] font-medium text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-[#CBD5E1] hover:bg-[#F8FAFC] active:scale-[0.99]"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#64748B]" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Clean Social Icon Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${social.label} (${social.handle})`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-[12px] font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                      >
                        <SocialBrandIcon id={social.id} className="h-3.5 w-3.5" />
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </motion.div>

                {/* Right Column: Executive Snapshot Card */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0"
                >
                  <ExecutiveSnapshotCard />
                </motion.div>
              </div>

              {/* Executive Metric Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 grid grid-cols-2 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white lg:mt-10 lg:grid-cols-4"
              >
                {HERO_METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`p-4 sm:p-5 ${
                      idx % 2 === 1 ? "border-l border-[#E2E8F0]" : ""
                    } ${idx >= 2 ? "border-t border-[#E2E8F0] lg:border-t-0" : ""} ${
                      idx === 2 ? "lg:border-l lg:border-[#E2E8F0]" : ""
                    }`}
                  >
                    <div className="font-mono text-[24px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F172A] sm:text-[28px]">
                      {metric.value}
                    </div>
                    <div className="mt-1.5 text-[13px] font-medium text-[#0F172A]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                      {metric.detail}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* ───────────────────────── LIVE TELEMETRY STRIP ───────────────────────── */}
          <TelemetryStrip />

          {/* ───────────────────────── PRODUCTION SYSTEMS ───────────────────────── */}
          <section id="systems" className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <motion.div {...sectionReveal} className="max-w-[700px]">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#64748B]">
                  01 / Production Engineering
                </div>
                <h2 className="mt-2.5 text-[30px] font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                  Deployed Production Systems
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                  Live web and mobile platforms engineered for university operations, commercial education, and enterprise trading.
                </p>
                <div className="mt-4 inline-flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-[#475569]">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                  <span>
                    <strong className="font-medium text-[#0F172A]">Private repositories:</strong>{" "}
                    Source code is kept private under institutional and client IP agreements. Every system below is live in production—inspect interactive architecture diagrams via the case-study drawer.
                  </span>
                </div>
              </motion.div>

              {/* 2x2 Grid with Spotlight Borders */}
              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
                {PRODUCTION_SYSTEMS.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <SpotlightCard className="h-full hover:shadow-[0_6px_24px_rgba(15,23,42,0.05)]">
                      <article className="flex h-full flex-col justify-between p-6 sm:p-7">
                        <div>
                          {/* Top Metadata */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] font-medium text-[#64748B]">
                                {project.index}
                              </span>
                              <span className="text-[#CBD5E1]">·</span>
                              <span className="text-[12px] font-medium text-[#475569]">
                                {project.category}
                              </span>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#334155]">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                              Live
                            </span>
                          </div>

                          {/* Title & Role */}
                          <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                            {project.name}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-[#475569]">
                            <span className="font-medium text-[#0F172A]">{project.role}</span>
                            <span className="text-[#CBD5E1]">·</span>
                            <span className="font-mono text-[11.5px] text-[#64748B]">
                              {project.domain}
                            </span>
                          </div>

                          {/* Summary */}
                          <p className="mt-3.5 text-[14px] leading-[1.65] text-[#475569]">
                            {project.summary}
                          </p>

                          {/* Architectural Pipeline Strip */}
                          <div className="mt-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-mono text-[11px] text-[#475569]">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {project.architecture.tiers.map((tier, tIdx) => (
                                <span
                                  key={tier.tierLabel}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <span className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 text-[#0F172A]">
                                    {tier.tierLabel}
                                  </span>
                                  {tIdx < project.architecture.tiers.length - 1 ? (
                                    <span className="text-[#94A3B8]">→</span>
                                  ) : null}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Stack pills */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[11px] text-[#475569]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-5">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#1E293B]"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            <span>View Architecture &amp; Case Study</span>
                          </button>

                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 text-[12.5px] font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                          >
                            <span>Visit</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                          </a>
                        </div>
                      </article>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>

              {/* Public Repositories & Research Datasets strip */}
              <motion.div
                {...sectionReveal}
                className="mt-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                      Selected Public Repositories &amp; Open Datasets
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#475569]">
                      Open academic codebases and research datasets available on GitHub.
                    </p>
                  </div>
                  <a
                    href="https://github.com/Esmael-Ahmed12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1.5 font-mono text-[11.5px] font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1]"
                  >
                    github.com/Esmael-Ahmed12
                    <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PUBLIC_ARTIFACTS.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-colors hover:border-[#CBD5E1]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.05em] text-[#64748B]">
                            {repo.kind}
                          </span>
                          <ArrowUpRight className="h-3 w-3 text-[#94A3B8] transition-colors group-hover:text-[#0F172A]" />
                        </div>
                        <div className="mt-1.5 break-words font-mono text-[11.5px] font-semibold text-[#0F172A]">
                          {repo.name}
                        </div>
                        <p className="mt-1 text-[12px] leading-[1.5] text-[#475569]">
                          {repo.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ───────────────────────── RESEARCH BENTO + PUBLICATIONS ───────────────────────── */}
          <section id="research" className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <motion.div {...sectionReveal} className="mb-10 max-w-[680px]">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#64748B]">
                  02 / Academic &amp; Editorial Impact
                </div>
                <h2 className="mt-2.5 text-[30px] font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                  Research, Publications &amp; Peer Review
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                  Advancing low-resource language models, agentic RAG systems for education, and trustworthy biomedical AI—paired with sustained international editorial service.
                </p>
              </motion.div>

              <ResearchBento />
              <PublicationsExplorer onCopyBibtex={handleCopyBibtex} />
            </div>
          </section>

          {/* ───────────────────────── LEADERSHIP ───────────────────────── */}
          <section id="leadership" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                {/* Left Narrative */}
                <motion.div {...sectionReveal} className="lg:col-span-5">
                  <div className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#64748B]">
                    03 / Technical Leadership
                  </div>
                  <h2 className="mt-2.5 text-[30px] font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-[34px]">
                    {LEADERSHIP_INFO.organization}
                  </h2>
                  <p className="mt-1.5 font-mono text-[12.5px] font-medium text-[#475569]">
                    {LEADERSHIP_INFO.role} · 52+ Active Trainees
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#475569]">
                    {LEADERSHIP_INFO.summary}
                  </p>

                  <div className="mt-6">
                    <div className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#64748B]">
                      Institutional Partners
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {LEADERSHIP_INFO.partners.map((partner) => (
                        <span
                          key={partner}
                          className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#0F172A]"
                        >
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="no-print mt-7 flex flex-wrap gap-3">
                    <a
                      href="https://appfactoryacademy.edu.et/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1E293B]"
                    >
                      <span>Visit Academy Portal</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(PRODUCTION_SYSTEMS[0])}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-[13px] font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1]"
                    >
                      <span>Inspect Architecture</span>
                    </button>
                  </div>
                </motion.div>

                {/* Right Track Matrix */}
                <motion.div
                  {...sectionReveal}
                  transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-7"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.07em] text-[#475569]">
                        Certification Tracks Coordinated
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#64748B]">
                        4 Active Tracks
                      </span>
                    </div>
                    <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0">
                      {LEADERSHIP_INFO.tracks.map((track, idx) => (
                        <div
                          key={track.code}
                          className={`p-5 sm:p-6 ${
                            idx % 2 === 1 ? "sm:border-l sm:border-[#E2E8F0]" : ""
                          } ${idx >= 2 ? "sm:border-t sm:border-[#E2E8F0]" : ""}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11.5px] font-semibold text-[#0F172A]">
                              {track.code}
                            </span>
                            <span className="font-mono text-[10.5px] text-[#64748B]">
                              {track.provider}
                            </span>
                          </div>
                          <h3 className="mt-3.5 text-[16px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                            {track.title}
                          </h3>
                          <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569]">
                            {track.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-[12.5px] text-[#475569]">
                      <span className="font-medium text-[#0F172A]">Academic Role:</span>{" "}
                      {PROFILE.affiliation}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ───────────────────────── TECH STACK MATRIX ───────────────────────── */}
          <section id="stack" className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <motion.div {...sectionReveal} className="mb-10 max-w-[680px]">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#64748B]">
                  04 / Engineering Capabilities
                </div>
                <h2 className="mt-2.5 text-[30px] font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                  Technical Stack Matrix
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                  Core languages, frameworks, ML workflows, and deployment environments used across production systems and peer-reviewed research.
                </p>
              </motion.div>

              <motion.div
                {...sectionReveal}
                className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
              >
                <div className="hidden grid-cols-12 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#64748B] md:grid">
                  <div className="col-span-3">Domain</div>
                  <div className="col-span-4">Focus</div>
                  <div className="col-span-5">Technologies</div>
                </div>

                <div className="divide-y divide-[#E2E8F0]">
                  {STACK_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="grid grid-cols-1 gap-3 px-5 py-5 transition-colors hover:bg-[#F8FAFC]/70 md:grid-cols-12 md:items-center md:gap-4 md:px-6"
                    >
                      <div className="flex items-center gap-3 md:col-span-3">
                        <span className="font-mono text-[11px] text-[#64748B]">
                          {group.index}
                        </span>
                        <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                          {group.domain}
                        </span>
                      </div>

                      <div className="text-[13px] leading-[1.55] text-[#475569] md:col-span-4">
                        {group.description}
                      </div>

                      <div className="flex flex-wrap gap-1.5 md:col-span-5 md:justify-end">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#0F172A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ───────────────────────── DUAL-TRACK CONTACT ───────────────────────── */}
          <section id="contact" className="bg-[#F8FAFC] py-20 sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <motion.div {...sectionReveal} className="mb-10 max-w-[640px]">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#64748B]">
                  05 / Direct Channels
                </div>
                <h2 className="mt-2.5 text-[30px] font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                  Start a Conversation
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                  Choose the track that best matches your inquiry for the fastest, most relevant response.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Column 1: Engineering & Consulting */}
                <motion.div {...sectionReveal}>
                  <SpotlightCard className="h-full">
                    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                            <Code2 className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#64748B]">
                            Track 01
                          </span>
                        </div>
                        <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                          Engineering &amp; Consulting
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569]">
                          Building a production web/mobile system or LMS? Let&apos;s discuss architecture, payment integrations, cloud deployment, or technical leadership.
                        </p>
                      </div>

                      <div className="no-print mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-5">
                        <a
                          href={`mailto:${PROFILE.email}?subject=Engineering%20Inquiry`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1E293B]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Email Inquiry</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-[13px] font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                        >
                          {emailCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#64748B]" />
                              <span>Copy Email</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>

                {/* Column 2: Research & PhD Collaboration */}
                <motion.div
                  {...sectionReveal}
                  transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="h-full">
                    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                            <GraduationCap className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#64748B]">
                            Track 02
                          </span>
                        </div>
                        <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                          Research &amp; PhD Collaboration
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569]">
                          AI/NLP research, peer review, or academic collaboration? Reach out for low-resource Amharic LLMs, digital health AI, or editorial inquiries.
                        </p>
                      </div>

                      <div className="no-print mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-5">
                        <a
                          href={`mailto:${PROFILE.email}?subject=Research%20Collaboration`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1E293B]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Email Research</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={scholarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 text-[12.5px] font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        >
                          <span>Scholar</span>
                          <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
                        </a>

                        <a
                          href={orcidUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 font-mono text-[12px] font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        >
                          <span>ORCID</span>
                          <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* ───────────────────────── FOOTER ───────────────────────── */}
        <footer className="border-t border-[#E2E8F0] bg-white">
          <div className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8">
            <div className="flex flex-col justify-between gap-4 text-[12.5px] text-[#64748B] sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-medium text-[#0F172A]">© 2026 {PROFILE.name}</span>
                <span className="hidden text-[#CBD5E1] sm:inline">·</span>
                <span className="font-mono text-[11.5px]">{PROFILE.email}</span>
                <span className="hidden text-[#CBD5E1] sm:inline">·</span>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="no-print inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#475569] hover:text-[#0F172A]"
                >
                  Command Palette
                  <kbd className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px]">
                    ⌘K
                  </kbd>
                </button>
              </div>

              <div className="flex items-center gap-2 sm:flex-wrap sm:gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] sm:h-auto sm:w-auto sm:rounded-none sm:border-0 sm:bg-transparent"
                  >
                    <span className="sm:hidden">
                      <SocialBrandIcon id={social.id} className="h-4 w-4" />
                    </span>
                    <span className="hidden sm:inline">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>

        {/* Interactive Overlays */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={(project) => setSelectedProject(project)}
          onCopyEmail={handleCopyEmail}
        />
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}

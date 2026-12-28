"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Lock, X } from "lucide-react";
import type { ProductionSystem } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface ProjectDrawerProps {
  project: ProductionSystem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-[680px] flex-col border-l border-[#E2E8F0] bg-white shadow-[-20px_0_60px_rgba(15,23,42,0.12)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#64748B]">
                    CASE STUDY {project.index}
                  </span>
                  <span className="text-[#CBD5E1]">/</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#475569]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    {project.status}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10.5px] text-[#64748B]">
                    <Lock className="h-2.5 w-2.5" />
                    Private Repo
                  </span>
                </div>
                <h2
                  id="drawer-title"
                  className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[25px]"
                >
                  {project.name}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#475569]">
                  {project.role} ·{" "}
                  <span className="font-mono text-[12px] text-[#64748B]">
                    {project.domain}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              <div className="space-y-7">
                {/* Overview */}
                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                    Project Overview
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#334155]">
                    {project.overview}
                  </p>
                </section>

                {/* Key Metadata Strip */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                      Category
                    </div>
                    <div className="mt-1 text-[12.5px] font-medium text-[#0F172A]">
                      {project.category}
                    </div>
                  </div>
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                        {metric.label}
                      </div>
                      <div className="mt-1 font-mono text-[12.5px] font-semibold tabular-nums text-[#0F172A]">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Institutional & Strategic Partnership (when present) */}
                {project.partnership ? (
                  <section className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
                    <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                      {project.partnership.title}
                    </h3>
                    <div className="mt-3 divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
                      {project.partnership.items.map((item) => (
                        <div
                          key={item.label}
                          className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[120px_1fr] sm:gap-4"
                        >
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#0F172A] sm:pt-0.5">
                            {item.label}
                          </span>
                          <p className="text-[13px] leading-[1.6] text-[#475569]">
                            {item.highlight ? (
                              <>
                                <strong className="font-semibold text-[#0F172A]">
                                  {item.highlight}
                                </strong>{" "}
                              </>
                            ) : null}
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null}

                {/* Custom SVG Architecture Diagram */}
                <section>
                  <ArchitectureDiagram
                    key={project.id}
                    architecture={project.architecture}
                  />
                </section>

                {/* Engineering Challenges */}
                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                    Engineering Challenges Solved
                  </h3>
                  <div className="mt-3 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0]">
                    {project.challenges.map((item, idx) => (
                      <div key={item.title} className="p-4">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-[11px] font-medium text-[#64748B]">
                            0{idx + 1}
                          </span>
                          <div>
                            <h4 className="text-[14px] font-semibold text-[#0F172A]">
                              {item.title}
                            </h4>
                            <p className="mt-1 text-[13.5px] leading-[1.6] text-[#475569]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Measurable Impact */}
                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                    Measurable Impact
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.impact.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#334155]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Tech Stack */}
                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                    Production Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {/* IP Note */}
                <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[12.5px] leading-[1.55] text-[#475569]">
                  Source repository is private due to institutional or client IP agreements. All architecture diagrams reflect the deployed production system accessible via the live link below.
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-[13px] font-medium text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                Close <span className="ml-1.5 font-mono text-[10px] text-[#64748B]">ESC</span>
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1E293B]"
              >
                <span>Visit Live System</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

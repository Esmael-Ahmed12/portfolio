"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { RESEARCH_DATA, SOCIAL_LINKS } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";

const scholarUrl =
  SOCIAL_LINKS.find((s) => s.id === "scholar")?.href ?? "https://scholar.google.com";
const orcidUrl =
  SOCIAL_LINKS.find((s) => s.id === "orcid")?.href ?? "https://orcid.org";
const rgUrl =
  SOCIAL_LINKS.find((s) => s.id === "researchgate")?.href ?? "https://www.researchgate.net";

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

export function ResearchBento() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      {/* Card 1: Scholarly Impact (7 cols) */}
      <motion.div {...fadeUp} className="md:col-span-7">
        <SpotlightCard className="h-full">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Google Scholar Impact
                </span>
                <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] text-[#475569]">
                  {RESEARCH_DATA.indexedWorks} indexed works
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-4">
                <div>
                  <div className="text-[48px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#0F172A] sm:text-[56px]">
                    {RESEARCH_DATA.citations}
                  </div>
                  <div className="mt-2 text-[13.5px] font-medium text-[#475569]">
                    Total Citations
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 border-l border-[#E2E8F0] pl-6">
                  <div>
                    <div className="font-mono text-[26px] font-semibold leading-none tabular-nums text-[#0F172A]">
                      {RESEARCH_DATA.hIndex}
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#64748B]">
                      h-index
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[26px] font-semibold leading-none tabular-nums text-[#0F172A]">
                      {RESEARCH_DATA.i10Index}
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#64748B]">
                      i10-index
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-5">
              <a
                href={scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-[12px] font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
              >
                Google Scholar
                <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
              </a>
              <a
                href={orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1.5 font-mono text-[11.5px] text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
              >
                ORCID
                <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
              </a>
              <a
                href={rgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[12px] text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
              >
                ResearchGate
                <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Card 2: ACL 2027 Acceptance (5 cols) */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-5"
      >
        <SpotlightCard className="h-full">
          <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#F8FAFC] p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F172A]/15 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F172A]">
                  <Sparkles className="h-3 w-3 text-[#0F172A]" />
                  {RESEARCH_DATA.venueHighlight.badge}
                </span>
              </div>
              <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                {RESEARCH_DATA.venueHighlight.title}
              </h3>
              <p className="mt-1 font-mono text-[11.5px] text-[#64748B]">
                Co-author · {RESEARCH_DATA.venueHighlight.domain}
              </p>
              <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#475569]">
                {RESEARCH_DATA.venueHighlight.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 font-mono text-[11px] text-[#64748B]">
              <span>Top-tier NLP Venue</span>
              <span className="font-medium text-[#0F172A]">ACL 2027</span>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Card 3: Verified Peer Reviews (7 cols) */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-7"
      >
        <SpotlightCard className="h-full">
          <div className="p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Peer Review Service
                </span>
                <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                  <span className="tabular-nums">{RESEARCH_DATA.peerReviews.count}</span>{" "}
                  Verified Peer Reviews
                </h3>
                <p className="mt-1 text-[13.5px] text-[#475569]">
                  Certified reviewer across{" "}
                  <span className="font-mono font-medium text-[#0F172A]">
                    {RESEARCH_DATA.peerReviews.journalCount}
                  </span>{" "}
                  international journals in digital health, AI, and engineering education.
                </p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[14px] font-semibold tabular-nums text-[#0F172A]">
                71+
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {RESEARCH_DATA.peerReviews.journals.map((journal) => (
                <span
                  key={journal}
                  className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium italic text-[#334155]"
                >
                  {journal}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Card 4: Associate Editor (5 cols) */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-5"
      >
        <SpotlightCard className="h-full">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                <Award className="h-3.5 w-3.5" />
                Editorial Leadership
              </span>
              <h3 className="mt-2.5 text-[19px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                {RESEARCH_DATA.editorial.role}
              </h3>
              <p className="mt-1 text-[13.5px] font-medium italic text-[#334155]">
                {RESEARCH_DATA.editorial.journal}
              </p>
              <p className="mt-3 text-[13px] leading-[1.6] text-[#475569]">
                {RESEARCH_DATA.editorial.summary}
              </p>
            </div>
            <div className="mt-5 border-t border-[#E2E8F0] pt-3.5 font-mono text-[11px] text-[#64748B]">
              {RESEARCH_DATA.editorial.institution}
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Card 5: Core Research Themes (Full 12 cols) */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 md:col-span-12 sm:p-7"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
            Core Research Themes
          </span>
          <span className="font-mono text-[11px] text-[#64748B]">
            Applied AI · Low-Resource NLP · Health Informatics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RESEARCH_DATA.themes.map((theme, idx) => (
            <div
              key={theme.title}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#CBD5E1]"
            >
              <span className="font-mono text-[10.5px] text-[#64748B]">
                0{idx + 1}
              </span>
              <h4 className="mt-1.5 text-[14px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                {theme.title}
              </h4>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#475569]">
                {theme.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

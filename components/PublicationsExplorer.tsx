"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, Check, Copy, FileText } from "lucide-react";
import {
  PUBLICATION_CATEGORIES,
  SELECTED_PUBLICATIONS,
  type Publication,
  type PublicationCategory,
} from "@/data/portfolio";

interface PublicationsExplorerProps {
  onCopyBibtex: (publication: Publication) => void;
}

export function PublicationsExplorer({ onCopyBibtex }: PublicationsExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<PublicationCategory>("All");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const categoryMatches =
    activeCategory === "All"
      ? SELECTED_PUBLICATIONS
      : SELECTED_PUBLICATIONS.filter((pub) => pub.category === activeCategory);

  const visiblePublications =
    activeCategory === "All" && !showAll
      ? categoryMatches.filter((pub) => pub.featured)
      : categoryMatches;

  const totalCount = SELECTED_PUBLICATIONS.length;
  const canToggleExpand = activeCategory === "All" && totalCount > 6;

  const handleCopy = (pub: Publication) => {
    onCopyBibtex(pub);
    setCopiedId(pub.id);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7"
    >
      {/* Header + Filter Pills */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
            <FileText className="h-3.5 w-3.5" />
            Publications Explorer
          </div>
          <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em] text-[#0F172A]">
            Selected Publications &amp; Preprints
          </h3>
        </div>

        {/* Category Filter Pills with smooth layoutId */}
        <div
          role="tablist"
          aria-label="Filter publications by research category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {PUBLICATION_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="pub-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[#0F172A]"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]" />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Publication List */}
      <div className="mt-1 divide-y divide-[#E2E8F0]">
        <AnimatePresence mode="popLayout" initial={false}>
          {visiblePublications.map((pub) => {
            const isCopied = copiedId === pub.id;
            return (
              <motion.div
                key={pub.id}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-start"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-[#0F172A]">
                      {pub.year}
                    </span>
                    <span className="text-[#CBD5E1]">·</span>
                    <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
                      {pub.category}
                    </span>
                    {pub.status ? (
                      <span className="rounded border border-[#0F172A]/15 bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0F172A]">
                        {pub.status}
                      </span>
                    ) : null}
                    {typeof pub.citations === "number" && pub.citations > 0 ? (
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs tabular-nums text-slate-700">
                        {pub.citations} {pub.citations === 1 ? "citation" : "citations"}
                      </span>
                    ) : null}
                  </div>

                  <h4 className="mt-1.5 text-[14.5px] font-medium leading-[1.45] text-[#0F172A]">
                    {pub.title}
                  </h4>

                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[#475569]">
                    <span>{pub.authors}</span>
                    <span className="mx-1.5 text-[#CBD5E1]">·</span>
                    <span className="italic text-[#334155]">{pub.venue}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(pub)}
                  aria-label={`Copy BibTeX citation for ${pub.title}`}
                  className="no-print inline-flex h-8 shrink-0 items-center gap-1.5 self-start rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 font-mono text-[11px] font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] hover:text-[#0F172A] sm:mt-0.5"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#64748B]" />
                      <span>BibTeX</span>
                    </>
                  )}
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Expand / Collapse Footer */}
      <div className="mt-2 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center">
        <span className="font-mono text-[11px] text-[#64748B]">
          Showing {visiblePublications.length} of{" "}
          {activeCategory === "All" ? totalCount : categoryMatches.length}{" "}
          {activeCategory === "All" ? "publications" : `in ${activeCategory}`}
        </span>

        {canToggleExpand ? (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[12px] font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
          >
            {showAll ? (
              <>
                <span>Show fewer</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#64748B]" />
              </>
            ) : (
              <>
                <span>Show all {totalCount} publications</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#64748B]" />
              </>
            )}
          </button>
        ) : (
          <span className="font-mono text-[11px] text-[#64748B]">
            17+ total indexed works on Google Scholar
          </span>
        )}
      </div>
    </motion.div>
  );
}

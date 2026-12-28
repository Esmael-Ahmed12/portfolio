"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  ExternalLink,
  Hash,
  Layers,
  Search,
} from "lucide-react";
import {
  NAV_ITEMS,
  PRODUCTION_SYSTEMS,
  PROFILE,
  SOCIAL_LINKS,
  type ProductionSystem,
} from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  icon: "section" | "external" | "drawer" | "copy" | "cv";
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProductionSystem) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const quick: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        keywords: "email contact mail copy esmael",
        icon: "copy",
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "action-download-cv",
        group: "Quick Actions",
        label: "Download Auto-Compiled CV (PDF)",
        hint: "GitHub Releases",
        keywords: "cv resume pdf download",
        icon: "cv",
        action: () => {
          window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const sections: CommandItem[] = NAV_ITEMS.map((nav) => ({
      id: `section-${nav.id}`,
      group: "Jump to Section",
      label: nav.label,
      hint: nav.href,
      keywords: `section navigate jump ${nav.label.toLowerCase()}`,
      icon: "section",
      action: () => {
        onClose();
        const target = document.querySelector(nav.href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      },
    }));

    const caseStudies: CommandItem[] = PRODUCTION_SYSTEMS.map((project) => ({
      id: `drawer-${project.id}`,
      group: "Architecture Case Studies",
      label: `${project.name} — Architecture`,
      hint: project.role,
      keywords: `architecture case study diagram ${project.name} ${project.stack.join(" ")}`,
      icon: "drawer",
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const liveApps: CommandItem[] = PRODUCTION_SYSTEMS.map((project) => ({
      id: `live-${project.id}`,
      group: "Launch Live Production Systems",
      label: project.name,
      hint: project.domain,
      keywords: `live app open launch ${project.name} ${project.domain}`,
      icon: "external",
      action: () => {
        window.open(project.url, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    const profiles: CommandItem[] = SOCIAL_LINKS.map((social) => ({
      id: `social-${social.id}`,
      group: "Academic & Social Profiles",
      label: social.label,
      hint: social.handle,
      keywords: `profile link ${social.label} ${social.handle}`,
      icon: "external",
      action: () => {
        window.open(social.href, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    return [...quick, ...sections, ...caseStudies, ...liveApps, ...profiles];
  }, [onClose, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const boundedIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, idx) => {
      const existing = map.get(item.group) ?? [];
      existing.push({ item, flatIndex: idx });
      map.set(item.group, existing);
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => inputRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setQuery("");
        setActiveIndex(0);
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[boundedIndex]) {
        e.preventDefault();
        const chosen = filtered[boundedIndex];
        setQuery("");
        setActiveIndex(0);
        chosen.action();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, filtered, boundedIndex, onClose]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "section":
        return <Hash className="h-3.5 w-3.5 text-[#64748B]" />;
      case "drawer":
        return <Layers className="h-3.5 w-3.5 text-[#475569]" />;
      case "copy":
        return <Copy className="h-3.5 w-3.5 text-[#475569]" />;
      case "cv":
        return <ArrowDownToLine className="h-3.5 w-3.5 text-[#0F172A]" />;
      default:
        return <ExternalLink className="h-3.5 w-3.5 text-[#64748B]" />;
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-[2px]"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="relative z-10 w-full max-w-[600px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to section, open live system, copy email, or download CV..."
                className="w-full bg-transparent text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="shrink-0 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#64748B] hover:text-[#0F172A]"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-[13px] text-[#64748B]">
                  No commands match <span className="font-mono text-[#0F172A]">&ldquo;{query}&rdquo;</span>.
                </div>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                      {group}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      {entries.map(({ item, flatIndex }) => {
                        const isActive = flatIndex === boundedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={() => {
                              setQuery("");
                              setActiveIndex(0);
                              item.action();
                            }}
                            className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                              isActive
                                ? "bg-[#F1F5F9] text-[#0F172A]"
                                : "text-[#334155] hover:bg-[#F8FAFC]"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-white">
                                {renderIcon(item.icon)}
                              </span>
                              <span className="truncate text-[13.5px] font-medium">
                                {item.label}
                              </span>
                            </span>
                            <span className="flex shrink-0 items-center gap-2">
                              <span className="hidden font-mono text-[11px] text-[#64748B] sm:inline">
                                {item.hint}
                              </span>
                              {isActive ? (
                                item.icon === "external" || item.icon === "cv" ? (
                                  <ArrowUpRight className="h-3.5 w-3.5 text-[#475569]" />
                                ) : (
                                  <CornerDownLeft className="h-3.5 w-3.5 text-[#475569]" />
                                )
                              ) : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono text-[10.5px] text-[#64748B]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span className="hidden sm:inline">Esmael Ahmed Abdu</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

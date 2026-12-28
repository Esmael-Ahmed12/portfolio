"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Info, MousePointerClick } from "lucide-react";
import type { ArchitectureNode, ProductionSystem } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  architecture: ProductionSystem["architecture"];
}

export function ArchitectureDiagram({ architecture }: ArchitectureDiagramProps) {
  const allNodes = useMemo<ArchitectureNode[]>(
    () => architecture.tiers.flatMap((tier) => tier.nodes),
    [architecture]
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    () => allNodes[0]?.id ?? ""
  );

  const selectedNode = useMemo(
    () => allNodes.find((n) => n.id === selectedNodeId) ?? allNodes[0],
    [allNodes, selectedNodeId]
  );

  const viewWidth = 600;
  const tierHeight = 86;
  const gapHeight = 40;
  const topPad = 22;
  const bottomPad = 22;
  const tiers = architecture.tiers;
  const totalHeight =
    topPad + bottomPad + tiers.length * tierHeight + (tiers.length - 1) * gapHeight;

  const sidePad = 20;
  const usableWidth = viewWidth - sidePad * 2;
  const nodeGap = 14;

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
          Interactive System Architecture
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#64748B]">
          <MousePointerClick className="h-3 w-3" />
          Click any node for design rationale
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white arch-dots">
        <svg
          viewBox={`0 0 ${viewWidth} ${totalHeight}`}
          className="block h-auto w-full"
          role="group"
          aria-label={`Interactive system architecture diagram: ${architecture.caption}`}
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5"
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {tiers.map((tier, tierIdx) => {
            const tierY = topPad + tierIdx * (tierHeight + gapHeight);
            const nodeCount = tier.nodes.length;
            const nodeAreaX = sidePad + 114;
            const nodeAreaWidth = usableWidth - 114;
            const nodeWidth =
              (nodeAreaWidth - nodeGap * (nodeCount - 1)) / nodeCount;
            const centerX = nodeAreaX + nodeAreaWidth / 2;

            const isLast = tierIdx === tiers.length - 1;
            const nextTierY = tierY + tierHeight + gapHeight;

            return (
              <g key={tier.tierLabel}>
                {/* Tier container */}
                <rect
                  x={sidePad}
                  y={tierY}
                  width={usableWidth}
                  height={tierHeight}
                  rx="10"
                  fill="#F8FAFC"
                  fillOpacity="0.92"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />

                {/* Tier label */}
                <text
                  x={sidePad + 13}
                  y={tierY + tierHeight / 2 - 4}
                  fill="#0F172A"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-inter), Inter, sans-serif"
                >
                  {tier.tierLabel}
                </text>
                <text
                  x={sidePad + 13}
                  y={tierY + tierHeight / 2 + 12}
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  LAYER 0{tierIdx + 1}
                </text>

                {/* Vertical divider */}
                <line
                  x1={sidePad + 102}
                  y1={tierY + 14}
                  x2={sidePad + 102}
                  y2={tierY + tierHeight - 14}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Subtle intra-tier horizontal flow connector between sibling nodes */}
                {nodeCount === 2 ? (
                  <g>
                    <line
                      x1={nodeAreaX + nodeWidth}
                      y1={tierY + tierHeight / 2}
                      x2={nodeAreaX + nodeWidth + nodeGap}
                      y2={tierY + tierHeight / 2}
                      stroke="#94A3B8"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                      className="arch-flow-pulse"
                    />
                  </g>
                ) : null}

                {/* Interactive Clickable Nodes */}
                {tier.nodes.map((node, nodeIdx) => {
                  const nx = nodeAreaX + nodeIdx * (nodeWidth + nodeGap);
                  const ny = tierY + 13;
                  const nh = tierHeight - 26;
                  const isSelected = selectedNode?.id === node.id;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${node.label}: ${node.note}`}
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Selection halo */}
                      {isSelected ? (
                        <rect
                          x={nx - 2.5}
                          y={ny - 2.5}
                          width={nodeWidth + 5}
                          height={nh + 5}
                          rx="9"
                          fill="none"
                          stroke="#0F172A"
                          strokeOpacity="0.16"
                          strokeWidth="3"
                        />
                      ) : null}

                      <rect
                        x={nx}
                        y={ny}
                        width={nodeWidth}
                        height={nh}
                        rx="7"
                        fill={isSelected ? "#F8FAFC" : "#FFFFFF"}
                        stroke={isSelected ? "#0F172A" : "#CBD5E1"}
                        strokeWidth={isSelected ? "1.5" : "1"}
                        style={{ transition: "stroke 160ms ease, fill 160ms ease" }}
                      />

                      {/* Top status bar */}
                      <rect
                        x={nx + 10}
                        y={ny + 10}
                        width={isSelected ? 22 : 14}
                        height={2.5}
                        rx="1.25"
                        fill={isSelected ? "#0F172A" : "#94A3B8"}
                        style={{ transition: "width 160ms ease, fill 160ms ease" }}
                      />

                      {/* Tag pill */}
                      <rect
                        x={nx + nodeWidth - 46}
                        y={ny + 7}
                        width={38}
                        height={15}
                        rx="4"
                        fill={isSelected ? "#0F172A" : "#F1F5F9"}
                        stroke={isSelected ? "#0F172A" : "#E2E8F0"}
                        strokeWidth="0.75"
                      />
                      <text
                        x={nx + nodeWidth - 27}
                        y={ny + 17.5}
                        textAnchor="middle"
                        fill={isSelected ? "#FFFFFF" : "#475569"}
                        fontSize="8"
                        fontWeight="600"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                      >
                        {node.tag}
                      </text>

                      <text
                        x={nx + 10}
                        y={ny + 34}
                        fill="#0F172A"
                        fontSize="11.5"
                        fontWeight="600"
                        fontFamily="var(--font-inter), Inter, sans-serif"
                      >
                        {node.label}
                      </text>
                      <text
                        x={nx + 10}
                        y={ny + 48}
                        fill="#64748B"
                        fontSize="9.5"
                        fontFamily="var(--font-inter), Inter, sans-serif"
                      >
                        {node.sublabel}
                      </text>
                    </g>
                  );
                })}

                {/* Downward animated data-flow connectors */}
                {!isLast ? (
                  <g>
                    {/* Base subtle track */}
                    <line
                      x1={centerX}
                      y1={tierY + tierHeight}
                      x2={centerX}
                      y2={nextTierY - 2}
                      stroke="#CBD5E1"
                      strokeWidth="1.5"
                    />
                    {/* Animated flow pulse */}
                    <line
                      x1={centerX}
                      y1={tierY + tierHeight}
                      x2={centerX}
                      y2={nextTierY - 2}
                      stroke="#0F172A"
                      strokeWidth="1.5"
                      strokeDasharray="5 7"
                      className="arch-flow-pulse"
                      markerEnd="url(#arch-arrow)"
                    />
                    {tier.connectorLabel ? (
                      <g>
                        <rect
                          x={centerX - 88}
                          y={tierY + tierHeight + 11}
                          width={176}
                          height={18}
                          rx="9"
                          fill="#FFFFFF"
                          stroke="#E2E8F0"
                          strokeWidth="1"
                        />
                        <text
                          x={centerX}
                          y={tierY + tierHeight + 23.5}
                          textAnchor="middle"
                          fill="#334155"
                          fontSize="9"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                        >
                          {tier.connectorLabel}
                        </text>
                      </g>
                    ) : null}
                  </g>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Node Engineering Note */}
      <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-3">
        <AnimatePresence mode="wait">
          {selectedNode ? (
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-2.5"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[12.5px] font-semibold text-[#0F172A]">
                    {selectedNode.label}
                  </span>
                  <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
                    {selectedNode.tag}
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#475569]">
                  {selectedNode.note}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";

import { useState, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/spot relative rounded-2xl p-[1px] transition-colors ${className}`}
      style={{
        backgroundColor: "#E2E8F0",
      }}
    >
      {/* Subtle mouse-tracking radial border sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(100, 116, 139, 0.52), rgba(203, 213, 225, 0.18) 45%, transparent 72%)`,
        }}
      />
      {/* Crisp inner card surface */}
      <div className="relative z-10 h-full w-full rounded-[15px] bg-white">
        {children}
      </div>
    </div>
  );
}

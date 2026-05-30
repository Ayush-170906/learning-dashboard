"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import type { ActivityDay } from "@/types";

const LEVEL_COLORS = [
  "#1A1500", // Empty / lowest intensity
  "#523F00", // Low intensity
  "#8A6B00", // Medium-low intensity
  "#C0980C", // Medium-high intensity
  "#F5C518", // High intensity (Electric Yellow)
];

interface ActivityTileProps {
  data: ActivityDay[];
}

export function ActivityTile({ data }: ActivityTileProps) {
  // Chunk into weeks of 7
  const weeks: ActivityDay[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const totalContributions = data.reduce((acc, d) => acc + d.count, 0);

  return (
    <motion.div
      whileHover={{ scale: 1.015, borderColor: "#F5C518" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-sharp border border-border-subtle bg-bg-card p-5 h-full noise-overlay cursor-default"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 10% 50%, rgba(245,197,24,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent-yellow" />
            <h2 className="font-display text-sm font-bold text-text-primary tracking-wide">
              ACTIVITY_LOG
            </h2>
          </div>
          <span className="text-[10px] font-mono text-text-muted uppercase">
            {totalContributions} PTS · 12 WEEKS
          </span>
        </div>

        {/* Contribution grid (GitHub-style) */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: (wi * 7 + di) * 0.005, // 5ms stagger per cell
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  title={`${day.date}: ${day.count} activity points`}
                  style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                  className="w-3 h-3 rounded-sharp flex-shrink-0 cursor-crosshair border border-black/10 hover:border-accent-yellow/50 transition-colors"
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend / Footer */}
        <div className="flex items-center justify-between text-[9px] font-mono text-text-muted pt-1 border-t border-border-subtle/50">
          <div className="flex items-center gap-2">
            <span>LESS</span>
            <div className="flex gap-1">
              {LEVEL_COLORS.map((color, i) => (
                <div
                  key={i}
                  style={{ backgroundColor: color }}
                  className="w-2.5 h-2.5 rounded-sharp border border-black/10"
                />
              ))}
            </div>
            <span>MORE</span>
          </div>
          <span>GRID_RESOLUTION_84_CELLS</span>
        </div>
      </div>
    </motion.div>
  );
}

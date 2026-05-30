"use client";

import { motion } from "framer-motion";
import {
  Zap, Clock, Award, TrendingUp, Flag,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  zap: Zap,
  clock: Clock,
  award: Award,
  "trending-up": TrendingUp,
  flag: Flag,
};

const COLOR_MAP = {
  yellow: {
    text: "text-accent-yellow",
    border: "border-accent-yellow/20",
    bg: "bg-accent-yellow/5",
    glow: "rgba(245,197,24,0.08)",
  },
  amber: {
    text: "text-accent-orange",
    border: "border-accent-orange/20",
    bg: "bg-accent-orange/5",
    glow: "rgba(255,107,0,0.08)",
  },
  orange: {
    text: "text-accent-orange",
    border: "border-accent-orange/20",
    bg: "bg-accent-orange/5",
    glow: "rgba(255,107,0,0.08)",
  },
  "yellow-green": {
    text: "text-[#A3E635]",
    border: "border-[#A3E635]/20",
    bg: "bg-[#A3E635]/5",
    glow: "rgba(163,230,53,0.08)",
  },
};

interface StatsTileProps {
  label: string;
  value: string;
  icon: string;
  color: keyof typeof COLOR_MAP;
  description?: string;
}

export function StatsTile({ label, value, icon, color, description }: StatsTileProps) {
  const c = COLOR_MAP[color] || COLOR_MAP.yellow;
  const Icon = ICON_MAP[icon] ?? Zap;

  return (
    <motion.div
      whileHover={{
        scale: 1.015,
        borderColor: "#F5C518",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "relative overflow-hidden rounded-sharp border border-border-subtle bg-bg-card p-5 h-full noise-overlay cursor-default",
        "border-t-2 border-t-accent-yellow/40" // Faint yellow top accent line
      )}
    >
      {/* Glow gradient underlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 100% 0%, ${c.glow} 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-4 h-full justify-between">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <p className="text-[10px] text-text-muted font-mono uppercase tracking-wider">
              {label}
            </p>
            <p className="font-mono text-2xl font-extrabold text-text-primary tracking-tight leading-none">
              {value}
            </p>
          </div>
          <div className={cn("w-7 h-7 rounded-sharp border flex items-center justify-center", c.bg, c.border)}>
            <Icon className={cn("w-3.5 h-3.5", c.text)} />
          </div>
        </div>

        {description && (
          <p className="text-[11px] font-mono text-text-muted leading-relaxed border-t border-border-subtle/50 pt-2 uppercase">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

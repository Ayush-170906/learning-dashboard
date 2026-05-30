"use client";

import { motion } from "framer-motion";
import { Flame, Activity, ShieldCheck } from "lucide-react";

interface HeroTileProps {
  streak: number;
}

export function HeroTile({ streak }: HeroTileProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.015, borderColor: "#F5C518" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-sharp border border-border-subtle bg-bg-card p-6 md:p-8 noise-overlay cursor-default"
    >
      {/* Subtle grid mesh overlay in electric yellow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(245,197,24,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(255,107,0,0.04) 0%, transparent 60%)",
        }}
      />

      {/* Animated horizontal yellow scan line (opacity pulse) */}
      <motion.div
        className="absolute inset-x-0 h-px bg-accent-yellow pointer-events-none"
        animate={{ 
          top: ["0%", "100%", "0%"],
          opacity: [0.1, 0.35, 0.1]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          {/* Pulsing System Status Indicator */}
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-yellow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-yellow"></span>
            </span>
            <span className="text-[10px] font-mono text-accent-yellow uppercase tracking-widest font-bold">
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight leading-tight">
            Welcome back, <span className="text-accent-yellow">Ayush</span>
          </h1>
          <p className="mt-2 text-text-muted text-xs md:text-sm font-mono max-w-xl leading-relaxed uppercase">
            LEARNING_SYSTEMS_ACTIVE // SECURE_CONNECTION // 3 LESSONS COMPLETED TODAY
          </p>
        </div>

        {/* Action / Streak items */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Flame streak */}
          <div className="flex flex-col items-center justify-center w-24 h-24 rounded-sharp border border-accent-yellow/20 bg-accent-yellow/5 relative overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Flame className="w-8 h-8 text-accent-yellow mb-1" />
            </motion.div>
            <span className="font-mono text-2xl font-bold text-accent-yellow">
              {streak}
            </span>
            <span className="text-[9px] text-accent-yellow/70 font-mono tracking-widest uppercase font-bold">
              STREAK
            </span>
          </div>

          {/* System diagnostics */}
          <div className="flex flex-col items-center justify-center w-24 h-24 rounded-sharp border border-border-subtle bg-bg-surface relative overflow-hidden">
            <ShieldCheck className="w-8 h-8 text-text-muted mb-1" />
            <span className="font-mono text-xl font-bold text-text-primary">
              98%
            </span>
            <span className="text-[9px] text-text-muted font-mono tracking-widest uppercase font-bold">
              HEALTH
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

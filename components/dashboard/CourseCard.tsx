"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Code2,
  Brain,
  Database,
  Globe,
  Layers,
  Cpu,
  BookOpen,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Course } from "@/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Brain,
  Database,
  Globe,
  Layers,
  Cpu,
  BookOpen,
  Workflow,
  // Fallback aliases
  code: Code2,
  brain: Brain,
  database: Database,
  globe: Globe,
  layers: Layers,
  cpu: Cpu,
  book: BookOpen,
  workflow: Workflow,
};

interface CourseCardProps {
  course: Course;
  index?: number;
}

function AnimatedProgressBar({ value }: { value: number }) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="h-1.5 w-full rounded-sharp bg-white/5 overflow-hidden">
      <motion.div
        className="h-full rounded-sharp bg-accent-yellow"
        initial={{ width: "0%" }}
        animate={{ width: started ? `${value}%` : "0%" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </div>
  );
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const Icon = ICON_MAP[course.icon_name] ?? BookOpen;

  return (
    <motion.div
      whileHover={{
        scale: 1.015,
        borderColor: "#F5C518",
        boxShadow: "0 8px 32px rgba(245,197,24,0.06)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-sharp border border-border-subtle bg-bg-card p-5 h-full cursor-pointer noise-overlay"
    >
      {/* Noise grain texture overlay (SVG filter, opacity 0.04) */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-5">
        {/* Card Header: Icon + Info */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-sharp bg-accent-yellow/5 border border-accent-yellow/20 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-accent-yellow" />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-display text-sm font-bold text-text-primary leading-tight truncate">
              {course.title}
            </h3>
            <p className="mt-1 text-[10px] text-text-muted font-mono tracking-wider">
              ID_{course.id.slice(0, 8).toUpperCase()}
            </p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-text-muted font-mono uppercase tracking-wider">
              Progress
            </span>
            <span className="text-xs font-mono font-bold text-accent-yellow">
              {course.progress}%
            </span>
          </div>
          <AnimatedProgressBar value={course.progress} />
        </div>
      </div>
    </motion.div>
  );
}

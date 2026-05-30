"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Settings,
  ChevronLeft,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "#" },
  { id: "courses", label: "Courses", icon: BookOpen, href: "#" },
  { id: "analytics", label: "Analytics", icon: BarChart2, href: "#" },
  { id: "achievements", label: "Achievements", icon: Trophy, href: "#" },
  { id: "settings", label: "Settings", icon: Settings, href: "#" },
];

export function Sidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.nav
        animate={{ width: collapsed ? 56 : 240 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "hidden md:flex flex-col h-full bg-bg-surface border-r border-border-subtle relative z-20 overflow-hidden flex-shrink-0 transition-shadow duration-300",
          "hover:shadow-[2px_0_16px_rgba(245,197,24,0.04)] hover:border-r-accent-yellow/30"
        )}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-border-subtle h-[73px]">
          <div className="w-8 h-8 rounded-sharp border border-accent-yellow/30 bg-accent-yellow/10 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-accent-yellow" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-sm font-bold text-text-primary tracking-wider whitespace-nowrap"
              >
                LEARN<span className="text-accent-yellow">OS</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-sharp text-sm transition-colors glow-focus h-10",
                  "hover:text-text-primary",
                  isActive ? "text-text-primary" : "text-text-muted"
                )}
                title={collapsed ? item.label : undefined}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-y-0 left-0 right-0 bg-accent-yellow/5 border-l-2 border-accent-yellow rounded-sharp"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0 relative z-10 transition-colors",
                    isActive ? "text-accent-yellow" : "text-text-muted"
                  )}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="relative z-10 whitespace-nowrap font-medium font-body text-xs"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </nav>

        {/* Collapse button */}
        <div className="px-2 py-4 border-t border-border-subtle h-[73px] flex items-center justify-center">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center px-3 py-2 rounded-sharp text-text-muted hover:text-text-primary hover:bg-[#F5C518]/5 hover:border hover:border-accent-yellow/10 transition-all glow-focus"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <motion.div
              animate={{ rotate: collapsed ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-surface/95 backdrop-blur-sm border-t border-border-subtle flex items-center justify-around px-2 py-2 h-16"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-sharp transition-colors flex-1 h-12",
                isActive ? "text-accent-yellow" : "text-text-muted"
              )}
              aria-label={item.label}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-highlight"
                  className="absolute inset-0 bg-accent-yellow/5 border-t-2 border-accent-yellow rounded-sharp"
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              <Icon className="w-4 h-4 relative z-10" />
              <span className="text-[9px] font-mono relative z-10 font-medium">
                {item.label.toUpperCase()}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

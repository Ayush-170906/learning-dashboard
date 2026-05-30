import type { ActivityDay } from "@/types";

/**
 * Generates 12 weeks of mock activity data for the contribution graph.
 * Purely deterministic — same output every render.
 */
export function generateActivityData(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const today = new Date();

  // Seed a simple deterministic pattern
  const seed = [0, 1, 2, 0, 3, 4, 1, 2, 0, 1, 3, 4, 2, 0, 1];

  for (let i = 83; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const level = (seed[(i + 3) % seed.length] +
      (i % 7 === 0 ? 2 : 0)) as ActivityDay["level"];

    days.push({
      date: date.toISOString().split("T")[0],
      count: level * 2,
      level: Math.min(level, 4) as ActivityDay["level"],
    });
  }

  return days;
}

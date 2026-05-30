import { getCourses } from "@/lib/supabase";
import { HeroTile } from "./HeroTile";
import { CourseCard } from "./CourseCard";
import { ActivityTile } from "./ActivityTile";
import { StatsTile } from "./StatsTile";
import { generateActivityData } from "@/lib/activity";
import { BentoAnimationWrapper } from "./BentoAnimationWrapper";
import type { Course } from "@/types";

export async function BentoGrid() {
  let courses: Course[] = [];
  let fetchError = false;

  try {
    courses = await getCourses();
  } catch (err) {
    console.error("Failed to fetch courses:", err);
    fetchError = true;
  }

  const activityData = generateActivityData();

  const tiles = [
    // Hero
    <div key="hero" className="col-span-12">
      <HeroTile streak={14} />
    </div>,

    // Stats
    <div key="stat1" className="col-span-12 md:col-span-6 lg:col-span-3">
      <StatsTile label="XP Earned" value="4,280" icon="zap" color="yellow" />
    </div>,
    <div key="stat2" className="col-span-12 md:col-span-6 lg:col-span-3">
      <StatsTile label="Hours Logged" value="127" icon="clock" color="amber" />
    </div>,
    <div key="stat3" className="col-span-12 md:col-span-6 lg:col-span-3">
      <StatsTile label="Certificates" value="6" icon="award" color="orange" />
    </div>,
    <div key="stat4" className="col-span-12 md:col-span-6 lg:col-span-3">
      <StatsTile label="Global Rank" value="#42" icon="trending-up" color="yellow-green" />
    </div>,

    // Error state if Supabase fails
    ...(fetchError
      ? [
          <div key="error" className="col-span-12">
            <div className="rounded-sharp border border-red-500/30 bg-red-500/5 p-4 text-xs font-mono text-red-400">
              [SYSTEM_ERROR] // Could not load courses. Check your Supabase environment configuration.
            </div>
          </div>,
        ]
      : []),

    // Course tiles (three cards from Supabase, each with 4-cols on large screens)
    ...courses.slice(0, 3).map((course, i) => (
      <div key={course.id} className="col-span-12 md:col-span-6 lg:col-span-4">
        <CourseCard course={course} index={i} />
      </div>
    )),

    // Activity graph
    <div key="activity" className="col-span-12 lg:col-span-8">
      <ActivityTile data={activityData} />
    </div>,

    // Next milestone card
    <div key="milestone" className="col-span-12 lg:col-span-4">
      <StatsTile
        label="Next Milestone"
        value="250 XP"
        icon="flag"
        color="orange"
        description="Complete 2 more lessons to unlock the Advanced React badge."
      />
    </div>,
  ];

  return <BentoAnimationWrapper tiles={tiles} />;
}

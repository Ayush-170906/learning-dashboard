import { Suspense } from "react";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { CoursesSkeleton } from "@/components/dashboard/CoursesSkeleton";

export default function DashboardPage() {
  return (
    <section className="grid-bg min-h-full relative">
      {/* Ambient glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none fixed top-[-200px] left-[200px] w-[600px] h-[600px] rounded-full opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle, #F5C518 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-[-100px] right-[100px] w-[500px] h-[500px] rounded-full opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle, #FF6B00 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 p-6 md:p-8">
        <Suspense fallback={<CoursesSkeleton />}>
          <BentoGrid />
        </Suspense>
      </div>
    </section>
  );
}

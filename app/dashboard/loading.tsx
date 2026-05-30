import { CoursesSkeleton } from "@/components/dashboard/CoursesSkeleton";

export default function DashboardLoading() {
  return (
    <div className="grid-bg min-h-full p-6 md:p-8">
      <CoursesSkeleton />
    </div>
  );
}

export function CoursesSkeleton() {
  return (
    <div className="grid grid-cols-12 gap-4">
      {/* Hero skeleton */}
      <div className="col-span-12">
        <div className="skeleton h-40 rounded-sharp border border-border-subtle" />
      </div>

      {/* Stats row */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="col-span-12 md:col-span-6 lg:col-span-3">
          <div className="skeleton h-28 rounded-sharp border border-border-subtle" />
        </div>
      ))}

      {/* Course tiles */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="col-span-12 md:col-span-6 lg:col-span-4">
          <div className="skeleton h-[126px] rounded-sharp border border-border-subtle" />
        </div>
      ))}

      {/* Activity tile */}
      <div className="col-span-12 lg:col-span-8">
        <div className="skeleton h-[182px] rounded-sharp border border-border-subtle" />
      </div>

      {/* Milestone tile */}
      <div className="col-span-12 lg:col-span-4">
        <div className="skeleton h-[182px] rounded-sharp border border-border-subtle" />
      </div>
    </div>
  );
}

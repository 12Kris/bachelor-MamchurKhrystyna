function Bar({ className = '' }) {
  return <div className={`bg-rose-100/70 rounded-md ${className}`} />;
}

function IconSquare({ className = '' }) {
  return <div className={`bg-gradient-to-br from-rose-100 to-orange-100 ${className}`} />;
}

export function VacancyCardSkeleton() {
  return (
    <div className="bg-white border border-rose-100 rounded-3xl p-5 sm:p-6 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <IconSquare className="w-11 h-11 rounded-xl shrink-0" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Bar className="h-5 w-3/5" />
            <Bar className="h-5 w-2/5" />
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Bar className="h-7 w-20 rounded-full" />
          <Bar className="h-10 w-10 rounded-xl" />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <Bar className="h-5 w-1/3" />
        <Bar className="h-5 w-1/4" />
      </div>
    </div>
  );
}

export function VacancyListSkeleton({ count = 5 }) {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <VacancyCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function FilterSidebarSkeleton() {
  const typeChips = ['w-16', 'w-14', 'w-20', 'w-18', 'w-16'];
  const sphereChips = ['w-24', 'w-20', 'w-24', 'w-16', 'w-20'];
  return (
    <aside className="shrink-0 w-60 hidden lg:block">
      <div className="bg-white border border-rose-100 rounded-3xl p-5 sticky top-24 animate-pulse">
        <div className="flex items-center gap-2 mb-5">
          <Bar className="h-4 w-4 rounded" />
          <Bar className="h-4 w-16" />
        </div>

        <div className="mb-6">
          <Bar className="h-3 w-20 mb-3" />
          <div className="flex flex-wrap gap-1.5">
            {typeChips.map((w, i) => (
              <Bar key={i} className={`h-7 ${w} rounded-full`} />
            ))}
          </div>
        </div>

        <div>
          <Bar className="h-3 w-20 mb-3" />
          <div className="flex flex-wrap gap-1.5">
            {sphereChips.map((w, i) => (
              <Bar key={i} className={`h-7 ${w} rounded-full`} />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export function SearchBarSkeleton() {
  return (
    <div className="flex gap-2 mb-6 animate-pulse">
      <Bar className="h-12 w-14 rounded-2xl lg:hidden" />
      <Bar className="h-12 flex-1 rounded-2xl" />
      <Bar className="h-12 w-24 rounded-2xl" />
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="mb-8 flex items-center gap-3 animate-pulse">
      <IconSquare className="w-12 h-12 rounded-2xl shrink-0" />
      <Bar className="h-8 w-56" />
    </div>
  );
}

export function SavedJobsSkeleton({ count = 4 }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="animate-pulse">
        <Bar className="h-5 w-32 mb-6" />
      </div>

      <div className="mb-8 animate-pulse">
        <Bar className="h-8 w-40" />
        <Bar className="h-5 w-24 mt-1" />
      </div>

      <VacancyListSkeleton count={count} />
    </div>
  );
}

export function CVRowSkeleton() {
  return (
    <div className="flex items-center gap-3 animate-pulse">
      <IconSquare className="w-10 h-10 rounded-xl shrink-0" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <Bar className="h-5 w-2/3" />
        <Bar className="h-4 w-1/3" />
      </div>
    </div>
  );
}

export function MatchListSkeleton({ count = 4 }) {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <VacancyCardSkeleton key={i} />
      ))}
    </div>
  );
}

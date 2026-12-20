export function Skel({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-theme-inner ${className}`}
    />
  );
}

function PageHeaderSkeleton() {
  return (
    <div className="pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Skel className="h-3.5 w-36 mb-6" />
        <Skel className="h-10 sm:h-12 w-3/4 max-w-xl mb-3" />
        <Skel className="h-4 w-full max-w-2xl mb-2" />
        <Skel className="h-4 w-2/3 max-w-lg" />
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading overview" className="flex-1">
      <div className="pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Skel className="h-7 w-80 max-w-full rounded-full mb-7" />
          <Skel className="h-12 sm:h-16 w-11/12 max-w-3xl mb-3" />
          <Skel className="h-12 sm:h-16 w-4/5 max-w-2xl mb-6" />
          <Skel className="h-4 w-full max-w-2xl mb-2" />
          <Skel className="h-4 w-5/6 max-w-xl mb-8" />
          <div className="flex flex-wrap gap-3 mb-14">
            <Skel className="h-10 w-48" />
            <Skel className="h-10 w-32" />
            <Skel className="h-10 w-24" />
            <Skel className="h-10 w-24" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-theme-card border border-line bg-surface overflow-hidden">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-5 sm:p-6 border-b sm:border-b-0 lg:border-r border-line-faint last:border-r-0"
              >
                <Skel className="h-3 w-28 mb-3" />
                <Skel className="h-8 w-24 mb-2" />
                <Skel className="h-3 w-36" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line py-12 sm:py-14 bg-canvas-alt/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="p-5 rounded-theme-card border border-line bg-surface space-y-3">
              <div className="flex justify-between">
                <Skel className="h-8 w-8" />
                <Skel className="h-3 w-8" />
              </div>
              <Skel className="h-4 w-40" />
              <Skel className="h-3 w-full" />
              <Skel className="h-3 w-4/5" />
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-line py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-theme-card border border-line bg-surface overflow-hidden">
              <div className="p-5 border-b border-line-faint bg-surface-sunk">
                <Skel className="h-32 w-full" />
              </div>
              <div className="p-5 space-y-2.5">
                <Skel className="h-5 w-48" />
                <Skel className="h-3.5 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading experience" className="flex-1">
      <PageHeaderSkeleton />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-5">
            <Skel className="h-4 w-44" />
            {[0, 1].map((i) => (
              <div key={i} className="p-5 rounded-theme-card border border-line bg-surface space-y-3">
                <Skel className="h-5 w-52" />
                <Skel className="h-3.5 w-40" />
                <Skel className="h-3.5 w-full" />
                <Skel className="h-3.5 w-5/6" />
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <Skel className="h-4 w-28" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="p-5 rounded-theme-card border border-line bg-surface flex justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <Skel className="h-4 w-56 max-w-full" />
                  <Skel className="h-3.5 w-44" />
                  <Skel className="h-3 w-32" />
                </div>
                <Skel className="h-10 w-14 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-6 border-t border-line">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 rounded-theme-card border border-line bg-surface space-y-2.5">
              <Skel className="h-3 w-full" />
              <Skel className="h-4 w-4/5" />
              <Skel className="h-3 w-2/3" />
              <Skel className="h-3 w-full mt-3" />
            </div>
          ))}
        </div>

        <div className="rounded-theme-card border border-line bg-surface divide-y divide-line-faint">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-1">
                <Skel className="h-3.5 w-16" />
                <Skel className="h-5 w-20" />
                <Skel className="h-4 w-64 max-w-full" />
              </div>
              <Skel className="h-3.5 w-16 hidden sm:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WorkSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading work" className="flex-1">
      <PageHeaderSkeleton />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 space-y-10 pb-16">
        <div className="rounded-theme-card border border-line bg-surface p-5 sm:p-6 space-y-4">
          <div className="flex justify-between">
            <Skel className="h-4 w-48" />
            <Skel className="h-4 w-36" />
          </div>
          <Skel className="h-2.5 w-full rounded-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Skel className="h-14 w-full" />
            <Skel className="h-14 w-full" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Skel className="h-4 w-32" />
          <div className="flex gap-2">
            <Skel className="h-9 w-80 max-w-full" />
            <Skel className="h-9 w-16" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-theme-card border border-line bg-surface overflow-hidden">
              <div className="p-5 border-b border-line-faint bg-surface-sunk space-y-3">
                <div className="flex justify-between">
                  <Skel className="h-5 w-28" />
                  <Skel className="h-4 w-16" />
                </div>
                <Skel className="h-32 w-full" />
              </div>
              <div className="p-5 sm:p-6 space-y-4">
                <Skel className="h-5 w-56" />
                <Skel className="h-3.5 w-4/5" />
                <Skel className="h-16 w-full" />
                <div className="flex gap-2">
                  <Skel className="h-5 w-16" />
                  <Skel className="h-5 w-20" />
                  <Skel className="h-5 w-14" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResearchSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading research" className="flex-1">
      <PageHeaderSkeleton />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <div className="rounded-theme-card border border-line bg-surface grid grid-cols-1 lg:grid-cols-[1fr_340px] overflow-hidden">
          <div className="p-6 sm:p-8 space-y-4">
            <Skel className="h-5 w-48 rounded-full" />
            <Skel className="h-7 w-11/12" />
            <Skel className="h-7 w-2/3" />
            <Skel className="h-4 w-3/4" />
            <Skel className="h-3.5 w-full" />
            <Skel className="h-3.5 w-5/6" />
            <div className="flex gap-2.5 pt-2">
              <Skel className="h-9 w-40" />
              <Skel className="h-9 w-28" />
            </div>
            <Skel className="h-28 w-full mt-3" />
          </div>
          <div className="p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-line bg-surface-sunk flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <Skel className="h-3 w-28" />
              <Skel className="h-12 w-28" />
              <Skel className="h-3.5 w-full" />
            </div>
            <Skel className="h-9 w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="p-5 sm:p-6 rounded-theme-card border border-line bg-surface space-y-3">
              <Skel className="h-3 w-28" />
              <Skel className="h-5 w-44" />
              <Skel className="h-3.5 w-full" />
              <Skel className="h-3.5 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StackSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading stack" className="flex-1">
      <PageHeaderSkeleton />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-theme-card border border-line bg-surface overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="p-5 sm:p-6 border-b lg:border-b-0 sm:border-r border-line-faint space-y-3">
              <div className="flex justify-between">
                <Skel className="h-3 w-6" />
                <Skel className="h-3 w-6" />
              </div>
              <Skel className="h-4 w-36" />
              <div className="flex flex-wrap gap-1.5 pt-2">
                {[0, 1, 2, 3, 4, 5, 6].map((p) => (
                  <Skel key={p} className="h-6 w-16" />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-theme-card border border-line bg-surface divide-y divide-line-faint">
          <div className="p-4">
            <Skel className="h-3 w-48" />
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="p-4 flex flex-col sm:flex-row justify-between gap-3">
              <Skel className="h-4 w-44" />
              <div className="flex flex-wrap gap-1.5">
                <Skel className="h-5 w-28" />
                <Skel className="h-5 w-24" />
                <Skel className="h-5 w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading contact" className="flex-1">
      <PageHeaderSkeleton />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 space-y-4">
          <Skel className="h-3 w-24" />
          <Skel className="h-20 w-full rounded-theme-card" />
          <Skel className="h-20 w-full rounded-theme-card" />
          <Skel className="h-20 w-full rounded-theme-card" />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <Skel className="h-3 w-36" />
          <div className="rounded-theme-card border border-line bg-surface divide-y divide-line-faint">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 flex items-center gap-3">
                <Skel className="h-5 w-5" />
                <div className="space-y-1.5 flex-1">
                  <Skel className="h-4 w-36" />
                  <Skel className="h-3 w-28" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading case study" className="space-y-8">
      <div className="space-y-3">
        <Skel className="h-3.5 w-48" />
        <Skel className="h-8 w-3/4" />
        <Skel className="h-4 w-full" />
        <Skel className="h-4 w-5/6" />
        <div className="flex gap-2 pt-2">
          <Skel className="h-9 w-28" />
          <Skel className="h-9 w-28" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="p-3.5 rounded-theme-card border border-line bg-surface-sunk space-y-2">
            <Skel className="h-2.5 w-16" />
            <Skel className="h-6 w-14" />
            <Skel className="h-2.5 w-20" />
          </div>
        ))}
      </div>

      <div className="rounded-theme-card border border-line bg-surface overflow-hidden">
        <div className="px-4 py-2.5 border-b border-line-faint flex justify-between">
          <Skel className="h-3 w-44" />
          <Skel className="h-3 w-32" />
        </div>
        <div className="p-5 space-y-4">
          <Skel className="h-40 w-full" />
          <Skel className="h-16 w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Skel className="h-28 w-full rounded-theme-card" />
        <Skel className="h-28 w-full rounded-theme-card" />
      </div>

      <div className="space-y-3">
        <Skel className="h-3 w-36" />
        <Skel className="h-4 w-full" />
        <Skel className="h-4 w-11/12" />
        <Skel className="h-4 w-4/5" />
      </div>
    </div>
  );
}

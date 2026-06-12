import { Skeleton } from '@/components/ui/skeleton'

// Shown while a single project case study is fetched on the server.
export default function ProjectLoading() {
  return (
    <article>
      <Skeleton className="aspect-[21/9] w-full rounded-none" />
      <div className="container relative -mt-20 max-w-4xl pb-16">
        <div className="rounded-2xl border bg-card p-8 shadow-lg md:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
          <Skeleton className="mt-4 h-9 w-3/4 md:h-12" />
          <Skeleton className="mt-5 h-5 w-full" />
          <Skeleton className="mt-2 h-5 w-5/6" />

          <div className="mt-6 flex flex-wrap gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-16 rounded" />
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-xl border bg-background p-5">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <Skeleton className="mt-3 h-4 w-24" />
                <Skeleton className="mt-3 h-3.5 w-full" />
                <Skeleton className="mt-2 h-3.5 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

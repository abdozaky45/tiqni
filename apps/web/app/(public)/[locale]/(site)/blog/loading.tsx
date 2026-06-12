import { Skeleton } from '@/components/ui/skeleton'

// Shown while the blog listing fetches posts on the server.
export default function BlogLoading() {
  return (
    <div className="container py-16 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <Skeleton className="mx-auto h-10 w-48 sm:h-12" />
        <Skeleton className="mx-auto mt-4 h-5 w-72 max-w-full" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border bg-card shadow-card">
            <Skeleton className="aspect-[16/10] w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

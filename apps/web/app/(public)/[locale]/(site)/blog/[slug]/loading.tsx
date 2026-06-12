import { Skeleton } from '@/components/ui/skeleton'

// Shown while a single blog post is fetched on the server.
export default function BlogPostLoading() {
  return (
    <article className="container max-w-3xl py-16">
      <Skeleton className="h-9 w-full md:h-12" />
      <Skeleton className="mt-3 h-9 w-2/3 md:h-12" />
      <Skeleton className="mt-5 h-5 w-full" />
      <Skeleton className="my-8 aspect-[16/9] w-full rounded-xl" />
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className={i % 4 === 3 ? 'h-4 w-2/3' : 'h-4 w-full'} />
        ))}
      </div>
    </article>
  )
}

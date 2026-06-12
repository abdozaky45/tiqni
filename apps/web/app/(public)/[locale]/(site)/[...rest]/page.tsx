import { notFound } from 'next/navigation'

/** Catch-all: any unmatched path under a locale renders the branded 404. */
export default function CatchAllPage() {
  notFound()
}

// PROTOTYPE: see components/prototype/README.md.
import type { BlogDoc, CoreContent } from '@/lib/content/types'

export const toPostSummary = (post: CoreContent<BlogDoc>) => ({
  slug: post.slug,
  title: post.title,
  date: post.date,
  summary: post.summary,
  tags: post.tags,
  minutes: Math.max(1, Math.round(post.readingTime.minutes)),
})

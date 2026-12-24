import type { BlogDoc } from '@/lib/content/types'
import Link from './link'
import siteMetadata from '@/data/site-metadata'

export type PostListItem = Pick<BlogDoc, 'slug' | 'title' | 'date' | 'tags'>

function groupByYear(posts: PostListItem[]) {
  const years = new Map<string, PostListItem[]>()
  for (const post of posts) {
    const year = post.date.slice(0, 4)
    years.set(year, [...(years.get(year) ?? []), post])
  }
  return [...years]
}

function formatDay(date: string) {
  return new Date(date).toLocaleDateString(siteMetadata.locale, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/** Posts grouped under their year. Expects them sorted newest first. */
export default function PostList({ posts }: { posts: PostListItem[] }) {
  return (
    <div className="mt-8 space-y-8">
      {groupByYear(posts).map(([year, yearPosts]) => (
        <section key={year} className="grid gap-x-6 gap-y-1 sm:grid-cols-[4rem_1fr]">
          <h3 className="tabular-nums text-neutral-500 dark:text-neutral-400">{year}</h3>
          <ul className="space-y-2">
            {yearPosts.map(({ slug, title, date }) => (
              <li key={slug} className="flex items-baseline justify-between gap-6">
                <Link href={`/blog/${slug}`} className="hover:underline">
                  {title}
                </Link>
                <time
                  dateTime={date}
                  className="shrink-0 text-sm tabular-nums text-neutral-500 dark:text-neutral-400"
                >
                  {formatDay(date)}
                </time>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

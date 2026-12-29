import type { BlogDoc } from '@/lib/content/types'
import Link from './link'
import siteMetadata from '@/data/site-metadata'

export type PostListItem = Pick<BlogDoc, 'slug' | 'title' | 'date' | 'tags'>

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(siteMetadata.locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export default function PostList({ posts }: { posts: PostListItem[] }) {
  return (
    <ul className="mt-6 space-y-5">
      {posts.map(({ slug, title, date }) => (
        <li key={slug}>
          <Link href={`/blog/${slug}`} className="font-medium hover:underline">
            {title}
          </Link>
          <p className="text-neutral-500 dark:text-neutral-400">
            <time dateTime={date}>{formatDate(date)}</time>
          </p>
        </li>
      ))}
    </ul>
  )
}

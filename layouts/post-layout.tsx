import type { BlogDoc, CoreContent } from '@/lib/content/types'

import Link from '@/components/link'
import { ReactNode } from 'react'
import siteMetadata from '@/data/site-metadata'
import { slug } from 'github-slugger'

interface LayoutProps {
  content: CoreContent<BlogDoc>
  /** The next oldest post, linked at the end. */
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, prev, children }: LayoutProps) {
  const { date, title, tags } = content

  return (
    <article>
      <header>
        <h1 className="text-balance pt-8 text-[2rem] leading-[1.2] tracking-[-0.015em] sm:text-[2.5rem]">
          {title}
        </h1>
        <p className="mt-4 text-neutral-500 dark:text-neutral-400">
          <time dateTime={date}>
            {new Date(date).toLocaleDateString(siteMetadata.locale, {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZone: 'UTC',
            })}
          </time>
          {tags.length > 0 && ', filed under '}
          {tags.map((tag, i) => (
            <span key={tag}>
              {i > 0 && ', '}
              <Link href={`/tags/${slug(tag)}`} className="quiet-link">
                {tag}
              </Link>
            </span>
          ))}
        </p>
      </header>
      <div className="prose mt-10 max-w-none dark:prose-invert">{children}</div>
      {prev && (
        <p className="mt-16 border-t border-neutral-200 pt-6 dark:border-neutral-800">
          <span className="text-neutral-500 dark:text-neutral-400">Next up: </span>
          <Link href={`/${prev.path}`} className="quiet-link">
            {prev.title}
          </Link>
        </p>
      )}
    </article>
  )
}

'use client'

// PROTOTYPE variant A, "One list". See README.md in this folder.
// One text column. The home page holds everything: intro, projects, then every post by
// year with filters in place, so there is no separate archive or tags page to visit.
import {
  INTRO,
  NAV,
  PROJECTS_LINE,
  PostSummary,
  SOCIAL,
  VLink,
  View,
  countTags,
  formatDate,
  groupByYear,
  hasTag,
  longDate,
  tagHref,
} from './shared'
import { ReactNode, useState } from 'react'
import { featuredProjects, pastProjects } from '@/data/projects'

import SearchButton from '@/components/search-button'
import ThemeSwitch from '@/components/theme-switch'

const muted = 'text-neutral-500 dark:text-neutral-400'
const underlined =
  'underline decoration-neutral-300 underline-offset-4 hover:decoration-current dark:decoration-neutral-600'
const h2 = 'text-xl font-medium'

export function VariantA(view: View) {
  return (
    <div className="mx-auto max-w-[42rem] px-6 pb-32 text-[17px] leading-7 text-neutral-900 dark:text-neutral-100">
      <header className="flex items-center justify-between py-8 sm:py-12">
        <VLink href="/" className="font-medium">
          Evan Nichols
        </VLink>
        <nav className="flex items-center gap-5">
          {NAV.filter((link) => link.href !== '/blog').map((link) => (
            <VLink
              key={link.href}
              href={link.href}
              className={
                link.pages.includes(view.page)
                  ? ''
                  : `${muted} hover:text-black dark:hover:text-white`
              }
              aria-current={link.pages.includes(view.page) ? 'page' : undefined}
            >
              {link.title}
            </VLink>
          ))}
          <span className="flex items-center gap-4 [&_svg]:h-5 [&_svg]:w-5">
            <SearchButton />
            <ThemeSwitch />
          </span>
        </nav>
      </header>
      <main>{content(view)}</main>
    </div>
  )
}

function content(view: View): ReactNode {
  switch (view.page) {
    case 'home':
      return (
        <>
          <p className="pt-8 text-[1.75rem] leading-[1.3] tracking-[-0.01em] sm:pt-12 sm:text-[2rem]">
            {INTRO} I build side projects and write now and then.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
            {SOCIAL.map((link) => (
              <VLink key={link.href} href={link.href} className={underlined}>
                {link.title}
              </VLink>
            ))}
          </p>
          <section className="mt-20">
            <h2 className={h2}>Projects</h2>
            <FeaturedProjects />
            <VLink href="/projects" className={`mt-6 inline-block ${underlined}`}>
              Older projects
            </VLink>
          </section>
          <section className="mt-20">
            <h2 className={h2}>Writing</h2>
            <FilterableList posts={view.posts} />
          </section>
        </>
      )
    case 'writing':
      return (
        <>
          <h1 className="pt-8 text-[2rem] tracking-[-0.01em]">
            {view.tag ? `Writing about ${view.tag}` : 'Writing'}
          </h1>
          {view.tag ? (
            <>
              <VLink href="/blog" className={`mt-3 inline-block ${underlined}`}>
                See all writing
              </VLink>
              <YearList posts={view.posts} />
            </>
          ) : (
            <FilterableList posts={view.posts} />
          )}
        </>
      )
    case 'post':
      return (
        <article>
          <h1 className="text-balance pt-8 text-[2rem] leading-[1.2] tracking-[-0.015em] sm:text-[2.5rem]">
            {view.post.title}
          </h1>
          <p className={`mt-4 ${muted}`}>
            {longDate(view.post.date)}, filed under{' '}
            {view.post.tags.map((tag, i) => (
              <span key={tag}>
                {i > 0 && ', '}
                <VLink href={tagHref(tag)} className={underlined}>
                  {tag}
                </VLink>
              </span>
            ))}
          </p>
          <div className="proto-prose prose mt-10 max-w-none dark:prose-invert">{view.body}</div>
          {view.older && (
            <p className="mt-16 border-t border-neutral-200 pt-6 dark:border-neutral-800">
              <span className={muted}>Next up: </span>
              <VLink href={`/blog/${view.older.slug}`} className={underlined}>
                {view.older.title}
              </VLink>
            </p>
          )}
        </article>
      )
    case 'projects':
      return (
        <>
          <h1 className="pt-8 text-[2rem] tracking-[-0.01em]">Projects</h1>
          <p className={`mt-2 ${muted}`}>{PROJECTS_LINE}</p>
          <FeaturedProjects />
          <ul className="mt-14 space-y-6">
            {pastProjects.map((project) => (
              <li key={project.slug} className="grid gap-x-6 sm:grid-cols-[4rem_1fr]">
                <span className={`tabular-nums ${muted}`}>{project.year}</span>
                <div>
                  <VLink href={`/blog/${project.slug}`} className="font-medium hover:underline">
                    {project.title}
                  </VLink>
                  <p className={muted}>{project.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )
    case 'about':
      return (
        <>
          <h1 className="pt-8 text-[2rem] tracking-[-0.01em]">About</h1>
          <div className="proto-prose prose mt-6 max-w-none dark:prose-invert">{view.body}</div>
          <p className="mt-10 flex flex-wrap gap-x-5 gap-y-1">
            {SOCIAL.map((link) => (
              <VLink key={link.href} href={link.href} className={underlined}>
                {link.title}
              </VLink>
            ))}
          </p>
        </>
      )
  }
}

function FeaturedProjects() {
  return (
    <ul className="mt-6 space-y-6">
      {featuredProjects.map((project) => (
        <li key={project.href}>
          <VLink href={project.href} className="font-medium hover:underline">
            {project.title}
          </VLink>
          <p className={muted}>{project.description}</p>
        </li>
      ))}
    </ul>
  )
}

function FilterableList({ posts }: { posts: PostSummary[] }) {
  const [tag, setTag] = useState<string>()
  const filters: [string | undefined, string][] = [
    [undefined, 'All'],
    ...countTags(posts).map(([t]) => [t, t] as [string, string]),
  ]
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1" role="group" aria-label="Filter by tag">
        {filters.map(([value, label]) => (
          <button
            key={label}
            onClick={() => setTag(value)}
            aria-pressed={tag === value}
            className={
              tag === value
                ? 'underline underline-offset-4'
                : `${muted} hover:text-black dark:hover:text-white`
            }
          >
            {label}
          </button>
        ))}
      </div>
      <YearList posts={tag ? posts.filter((p) => hasTag(p, tag)) : posts} />
    </>
  )
}

function YearList({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="mt-8 space-y-8">
      {groupByYear(posts).map(({ year, posts }) => (
        <section key={year} className="grid gap-x-6 gap-y-1 sm:grid-cols-[4rem_1fr]">
          <h3 className={`tabular-nums ${muted}`}>{year}</h3>
          <ul className="space-y-2">
            {posts.map((post) => (
              <li key={post.slug} className="flex items-baseline justify-between gap-6">
                <VLink href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </VLink>
                <time dateTime={post.date} className={`shrink-0 text-sm tabular-nums ${muted}`}>
                  {formatDate(post.date, { month: 'short', day: 'numeric' })}
                </time>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

'use client'

// PROTOTYPE variant B, "Side rail". See README.md in this folder.
// A tinted rail holds who, where and (on posts) the table of contents, and never moves.
// The reading pane leads with the newest post and gives every post its summary.
import {
  INTRO,
  NAV,
  PROJECTS_LINE,
  PostSummary,
  SOCIAL,
  VLink,
  View,
  countTags,
  longDate,
  tagHref,
} from './shared'
import { featuredProjects, pastProjects } from '@/data/projects'

import Image from '@/components/image'
import { ReactNode } from 'react'
import SearchButton from '@/components/search-button'
import ThemeSwitch from '@/components/theme-switch'

const muted = 'text-slate-600 dark:text-slate-400'
const link = 'text-primary-500 hover:underline underline-offset-4 dark:text-primary-300'
const h1 = 'text-4xl font-bold tracking-[-0.02em]'

export function VariantB(view: View) {
  const toc = view.page === 'post' ? view.toc : []
  const topDepth = Math.min(...toc.map((item) => item.depth))
  const sections = toc.filter((item) => item.depth === topDepth)

  return (
    <div className="text-slate-900 dark:text-slate-100 lg:grid lg:grid-cols-[19rem_1fr]">
      <header className="bg-primary-50 px-6 py-6 dark:bg-slate-900 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:px-8 lg:py-10">
        <div className="flex items-center justify-between lg:block">
          <VLink href="/" className="flex items-center gap-3 lg:block">
            <Image
              src="/static/images/avatar.png"
              alt=""
              width={144}
              height={144}
              className="h-10 w-10 rounded-full lg:h-[4.5rem] lg:w-[4.5rem]"
            />
            <span className="text-xl font-bold tracking-[-0.01em] lg:mt-5 lg:block">
              Evan Nichols
            </span>
          </VLink>
          <Tools className="lg:hidden" />
        </div>
        <p className={`mt-2 hidden leading-6 lg:block ${muted}`}>{INTRO}</p>
        <nav className="mt-4 flex gap-1 lg:-mx-3 lg:mt-8 lg:flex-col">
          {NAV.map((item) => {
            const active = item.pages.includes(view.page)
            return (
              <VLink
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 font-medium ${
                  active
                    ? 'bg-primary-500 text-white'
                    : 'hover:bg-primary-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.title}
              </VLink>
            )
          })}
        </nav>
        {sections.length > 1 && (
          <nav className="mt-8 hidden text-sm lg:block" aria-label="On this page">
            <p className="font-medium">On this page</p>
            <ul className={`mt-2 space-y-1.5 ${muted}`}>
              {sections.map((item) => (
                <li key={item.url}>
                  <a href={item.url} className="hover:text-primary-500 dark:hover:text-primary-300">
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="mt-auto hidden pb-10 pt-10 lg:block">
          <Social />
          <Tools className="mt-5" />
        </div>
      </header>
      <div className="px-6 pb-32 pt-10 lg:px-16 lg:pt-20">
        <main className="max-w-[44rem]">{content(view)}</main>
        <div className="mt-20 lg:hidden">
          <Social />
        </div>
      </div>
    </div>
  )
}

function Social() {
  return (
    <p className={`flex flex-wrap gap-x-4 gap-y-1 text-sm ${muted}`}>
      {SOCIAL.map((item) => (
        <VLink key={item.href} href={item.href} className="hover:underline">
          {item.title}
        </VLink>
      ))}
    </p>
  )
}

function Tools({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 [&_svg]:h-5 [&_svg]:w-5 ${className}`}>
      <SearchButton />
      <ThemeSwitch />
    </div>
  )
}

function content(view: View): ReactNode {
  switch (view.page) {
    case 'home': {
      const [latest, ...rest] = view.posts
      return (
        <>
          <article>
            <p className={muted}>Latest post, {longDate(latest.date)}</p>
            <h1 className="mt-3 text-balance text-4xl font-bold leading-[1.12] tracking-[-0.025em] sm:text-5xl">
              <VLink href={`/blog/${latest.slug}`} className="hover:text-primary-500">
                {latest.title}
              </VLink>
            </h1>
            <p className="mt-5 text-xl leading-8">{latest.summary}</p>
            <VLink
              href={`/blog/${latest.slug}`}
              className="mt-7 inline-block rounded-lg bg-primary-500 px-5 py-2.5 font-medium text-white hover:bg-primary-600"
            >
              Read the post
            </VLink>
          </article>
          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-[-0.01em]">More writing</h2>
            <PostList posts={rest.slice(0, 5)} />
            <VLink href="/blog" className={`mt-8 inline-block font-medium ${link}`}>
              All {view.posts.length} posts
            </VLink>
          </section>
          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-[-0.01em]">Projects</h2>
            <FeaturedProjects />
            <VLink href="/projects" className={`mt-8 inline-block font-medium ${link}`}>
              All projects
            </VLink>
          </section>
        </>
      )
    }
    case 'writing':
      return (
        <>
          <h1 className={h1}>{view.tag ? `Writing about ${view.tag}` : 'Writing'}</h1>
          {view.tag ? (
            <VLink href="/blog" className={`mt-4 inline-block font-medium ${link}`}>
              See all writing
            </VLink>
          ) : (
            <p className="mt-4 flex flex-wrap gap-2">
              {countTags(view.posts).map(([tag, count]) => (
                <VLink
                  key={tag}
                  href={tagHref(tag)}
                  className="rounded-lg bg-primary-50 px-3 py-1 text-sm hover:bg-primary-100 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  {tag} <span className={muted}>{count}</span>
                </VLink>
              ))}
            </p>
          )}
          <PostList posts={view.posts} />
        </>
      )
    case 'post':
      return (
        <article>
          <p className={muted}>
            {longDate(view.post.date)}, {view.post.minutes} min read
          </p>
          <h1 className="mt-3 text-balance text-4xl font-bold leading-[1.12] tracking-[-0.025em] sm:text-5xl">
            {view.post.title}
          </h1>
          <div className="proto-prose prose prose-lg prose-slate mt-10 max-w-none dark:prose-invert">
            {view.body}
          </div>
          <nav className="mt-16 grid gap-4 sm:grid-cols-2" aria-label="More posts">
            {[['Older', view.older] as const, ['Newer', view.newer] as const].map(
              ([label, post]) =>
                post && (
                  <VLink
                    key={label}
                    href={`/blog/${post.slug}`}
                    className="rounded-lg bg-primary-50 p-5 hover:bg-primary-100 dark:bg-slate-900 dark:hover:bg-slate-800"
                  >
                    <span className={`text-sm ${muted}`}>{label}</span>
                    <span className="mt-1 block font-medium">{post.title}</span>
                  </VLink>
                )
            )}
          </nav>
        </article>
      )
    case 'projects':
      return (
        <>
          <h1 className={h1}>Projects</h1>
          <p className={`mt-3 text-lg ${muted}`}>{PROJECTS_LINE}</p>
          <FeaturedProjects />
          <h2 className="mt-16 text-2xl font-bold tracking-[-0.01em]">Older projects</h2>
          <ul className="mt-6 space-y-7">
            {pastProjects.map((project) => (
              <li key={project.slug}>
                <VLink
                  href={`/blog/${project.slug}`}
                  className="text-lg font-medium hover:underline"
                >
                  {project.title}
                </VLink>{' '}
                <span className={muted}>{project.year}</span>
                <p className={`mt-0.5 ${muted}`}>{project.description}</p>
              </li>
            ))}
          </ul>
        </>
      )
    case 'about':
      return (
        <>
          <h1 className={h1}>About</h1>
          <div className="proto-prose prose prose-lg prose-slate mt-6 max-w-none dark:prose-invert">
            {view.body}
          </div>
        </>
      )
  }
}

function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="mt-8 space-y-9">
      {posts.map((post) => (
        <li key={post.slug}>
          <p className={`text-sm ${muted}`}>{longDate(post.date)}</p>
          <h3 className="mt-1 text-xl font-medium leading-7">
            <VLink href={`/blog/${post.slug}`} className="hover:text-primary-500 hover:underline">
              {post.title}
            </VLink>
          </h3>
          {post.summary && <p className={`mt-1 ${muted}`}>{post.summary.replace(/`/g, '')}</p>}
        </li>
      ))}
    </ul>
  )
}

function FeaturedProjects() {
  return (
    <ul className="mt-8 grid gap-8 sm:grid-cols-2">
      {featuredProjects.map((project) => (
        <li key={project.href}>
          <VLink href={project.href} className="group block">
            <Image
              src={project.imgSrc}
              alt=""
              width={1088}
              height={612}
              className="rounded-lg border border-slate-200 dark:border-slate-800"
            />
            <span className="mt-4 block text-lg font-medium group-hover:underline">
              {project.title}
            </span>
          </VLink>
          <p className={`mt-1 ${muted}`}>{project.description}</p>
        </li>
      ))}
    </ul>
  )
}

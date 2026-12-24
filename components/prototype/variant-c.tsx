'use client'

// PROTOTYPE variant C, "Showcase". See README.md in this folder.
// Projects first: display-size type, then each project on a full-width panel in its own
// brand color. Writing becomes a compact index of titles underneath.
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
  longDate,
  tagHref,
} from './shared'
import { featuredProjects, pastProjects } from '@/data/projects'

import Image from '@/components/image'
import { ReactNode } from 'react'
import SearchButton from '@/components/search-button'
import ThemeSwitch from '@/components/theme-switch'

const muted = 'text-neutral-600 dark:text-neutral-400'
const display =
  'text-balance text-[2.75rem] font-medium leading-[1.02] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]'
const h2 = 'text-3xl font-medium tracking-[-0.025em] sm:text-4xl'
const pill =
  'inline-block rounded-full bg-neutral-100 px-5 py-2.5 font-medium hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700'

// Sampled from each project's own site.
const panelColors: Record<string, string> = {
  'From Game': 'bg-[#f97316] text-black',
  'The Barn Players': 'bg-[#5c2a38] text-white',
}

export function VariantC(view: View) {
  return (
    <div className="mx-auto max-w-[84rem] px-5 pb-32 text-black dark:text-white sm:px-10">
      <header className="flex items-center justify-between gap-4 py-6">
        <VLink href="/" className="text-lg font-medium tracking-[-0.01em]">
          <span className="sm:hidden">Evan</span>
          <span className="hidden sm:inline">Evan Nichols</span>
        </VLink>
        <nav className="flex items-center gap-4 sm:gap-7">
          {NAV.map((item) => (
            <VLink
              key={item.href}
              href={item.href}
              aria-current={item.pages.includes(view.page) ? 'page' : undefined}
              className="underline-offset-8 hover:underline aria-[current]:underline"
            >
              {item.title}
            </VLink>
          ))}
          <span className="flex items-center gap-4 [&_svg]:h-5 [&_svg]:w-5">
            <SearchButton />
            <ThemeSwitch />
          </span>
        </nav>
      </header>
      <main>{content(view)}</main>
      <footer className="mt-28 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
        <p className={h2}>Say hello</p>
        <p className="flex flex-wrap gap-x-6 gap-y-1 text-lg">
          {SOCIAL.map((item) => (
            <VLink key={item.href} href={item.href} className="underline-offset-4 hover:underline">
              {item.title}
            </VLink>
          ))}
        </p>
      </footer>
    </div>
  )
}

function content(view: View): ReactNode {
  switch (view.page) {
    case 'home':
      return (
        <>
          <h1 className={`max-w-[15ch] pb-14 pt-14 sm:pb-20 sm:pt-24 ${display}`}>
            {PROJECTS_LINE}
          </h1>
          <ProjectPanels />
          <section className="mt-28">
            <h2 className={h2}>Older projects</h2>
            <PastProjects limit={4} />
            <VLink href="/projects" className={`mt-10 ${pill}`}>
              All projects
            </VLink>
          </section>
          <section className="mt-28">
            <h2 className={h2}>Writing</h2>
            <PostIndex posts={view.posts.slice(0, 6)} />
            <VLink href="/blog" className={`mt-10 ${pill}`}>
              All {view.posts.length} posts
            </VLink>
          </section>
          <section className="mt-28 items-center gap-12 md:grid md:grid-cols-[18rem_1fr]">
            <Image
              src="/static/images/avatar.png"
              alt="Evan Nichols"
              width={576}
              height={576}
              className="w-40 rounded-[1.75rem] md:w-full"
            />
            <div className="mt-8 md:mt-0">
              <p className="max-w-[28ch] text-3xl font-medium leading-[1.2] tracking-[-0.025em] sm:text-4xl sm:leading-[1.2]">
                {INTRO}
              </p>
              <VLink href="/about" className={`mt-8 ${pill}`}>
                More about me
              </VLink>
            </div>
          </section>
        </>
      )
    case 'writing':
      return (
        <>
          <h1 className={`pt-14 sm:pt-24 ${display}`}>
            {view.tag ? `Writing about ${view.tag}` : 'Writing'}
          </h1>
          <p className="mt-8 flex flex-wrap gap-2">
            {view.tag ? (
              <VLink href="/blog" className={pill}>
                See all writing
              </VLink>
            ) : (
              countTags(view.posts).map(([tag]) => (
                <VLink key={tag} href={tagHref(tag)} className={pill}>
                  {tag}
                </VLink>
              ))
            )}
          </p>
          <PostIndex posts={view.posts} />
        </>
      )
    case 'post':
      return (
        <article>
          <header className="mx-auto max-w-[60rem] pb-14 pt-14 text-center sm:pt-24">
            <h1 className="text-balance text-4xl font-medium leading-[1.06] tracking-[-0.035em] sm:text-6xl">
              {view.post.title}
            </h1>
            <p className={`mt-6 text-lg ${muted}`}>{longDate(view.post.date)}</p>
          </header>
          <div className="proto-prose prose prose-lg prose-neutral mx-auto max-w-[42rem] dark:prose-invert">
            {view.body}
          </div>
          {view.older && (
            <VLink
              href={`/blog/${view.older.slug}`}
              className="mt-24 block rounded-[1.75rem] bg-neutral-100 p-8 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 sm:p-12"
            >
              <span className={muted}>Read next</span>
              <span className={`mt-2 block max-w-[24ch] ${h2}`}>{view.older.title}</span>
            </VLink>
          )}
        </article>
      )
    case 'projects':
      return (
        <>
          <h1 className={`pb-14 pt-14 sm:pb-20 sm:pt-24 ${display}`}>Projects</h1>
          <ProjectPanels />
          <h2 className={`mt-28 ${h2}`}>Older projects</h2>
          <PastProjects />
        </>
      )
    case 'about':
      return (
        <div className="gap-16 pt-14 sm:pt-24 lg:grid lg:grid-cols-[26rem_1fr]">
          <Image
            src="/static/images/avatar.png"
            alt="Evan Nichols"
            width={832}
            height={832}
            className="w-full max-w-[26rem] rounded-[1.75rem]"
          />
          <div className="mt-10 max-w-[40rem] lg:mt-0">
            <h1 className="text-5xl font-medium tracking-[-0.04em] sm:text-6xl">About me</h1>
            <div className="proto-prose prose prose-xl prose-neutral mt-8 max-w-none dark:prose-invert">
              {view.body}
            </div>
          </div>
        </div>
      )
  }
}

function ProjectPanels() {
  return (
    <ul className="space-y-6">
      {featuredProjects.map((project) => (
        <li key={project.href}>
          <VLink
            href={project.href}
            className={`group grid items-center gap-8 overflow-hidden rounded-[1.75rem] p-7 sm:p-12 lg:grid-cols-[1fr_1.6fr] lg:gap-14 ${
              panelColors[project.title] ?? 'bg-neutral-100 text-black'
            }`}
          >
            <span>
              <span className="block text-4xl font-medium tracking-[-0.035em] underline-offset-8 group-hover:underline sm:text-5xl">
                {project.title}
              </span>
              <span className="mt-4 block text-lg leading-7">{project.description}</span>
            </span>
            <Image
              src={project.imgSrc}
              alt={`Screenshot of ${project.title}`}
              width={1088}
              height={612}
              className="w-full rounded-xl"
            />
          </VLink>
        </li>
      ))}
    </ul>
  )
}

function PastProjects({ limit }: { limit?: number }) {
  return (
    <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {pastProjects.slice(0, limit).map((project) => (
        <li key={project.slug}>
          <VLink
            href={`/blog/${project.slug}`}
            className="text-xl font-medium leading-6 tracking-[-0.01em] underline-offset-4 hover:underline"
          >
            {project.title}
          </VLink>
          <p className={`mt-2 ${muted}`}>{project.description}</p>
          <p className={`mt-2 ${muted}`}>{project.year}</p>
        </li>
      ))}
    </ul>
  )
}

function PostIndex({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <VLink
            href={`/blog/${post.slug}`}
            className="text-balance text-xl font-medium leading-7 tracking-[-0.01em] underline-offset-4 hover:underline"
          >
            {post.title}
          </VLink>
          <p className={`mt-1 ${muted}`}>
            {formatDate(post.date, { month: 'long', year: 'numeric' })}
          </p>
        </li>
      ))}
    </ul>
  )
}

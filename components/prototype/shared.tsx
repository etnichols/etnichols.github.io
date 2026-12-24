'use client'

// PROTOTYPE: see README.md in this folder.
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import Link from '@/components/link'
import { slug as slugify } from 'github-slugger'
import { useSearchParams } from 'next/navigation'

export const VARIANTS = [
  { key: 'current', name: 'Today’s site' },
  { key: 'A', name: 'One list' },
  { key: 'B', name: 'Side rail' },
  { key: 'C', name: 'Showcase' },
] as const

export type PostSummary = {
  slug: string
  title: string
  date: string
  summary?: string
  tags: string[]
  minutes: number
}

type Neighbor = { slug: string; title: string }

export type View =
  | { page: 'home'; posts: PostSummary[] }
  | { page: 'writing'; posts: PostSummary[]; tag?: string }
  | {
      page: 'post'
      post: PostSummary
      toc: { value: string; url: string; depth: number }[]
      newer?: Neighbor
      older?: Neighbor
      body: ReactNode
    }
  | { page: 'projects' }
  | { page: 'about'; body: ReactNode }

export const INTRO =
  'I’m a software engineer at Interact. Before that, I worked at Google on Assignments and Forms.'
export const PROJECTS_LINE = 'Things I’ve built for fun, for friends, and for school.'

export const NAV = [
  { href: '/blog', title: 'Writing', pages: ['writing', 'post'] },
  { href: '/projects', title: 'Projects', pages: ['projects'] },
  { href: '/about', title: 'About', pages: ['about'] },
]

export const SOCIAL = [
  { href: 'mailto:e3t5n6@gmail.com', title: 'Email' },
  { href: 'https://github.com/etnichols', title: 'GitHub' },
  { href: 'https://linkedin.com/in/etnichols/', title: 'LinkedIn' },
  { href: 'https://twitter.com/etnichols_', title: 'Twitter' },
]

export function useVariant() {
  const key = useSearchParams().get('variant')
  return VARIANTS.find((v) => v.key.toLowerCase() === key?.toLowerCase()) ?? VARIANTS[0]
}

/** A link that stays inside the variant being viewed. */
export function VLink({ href = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { key } = useVariant()
  return <Link href={href.startsWith('/') ? `${href}?variant=${key}` : href} {...rest} />
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date).toLocaleDateString('en-US', { timeZone: 'UTC', ...options })
}

export const longDate = (date: string) =>
  formatDate(date, { year: 'numeric', month: 'long', day: 'numeric' })

export function groupByYear(posts: PostSummary[]) {
  const years: { year: string; posts: PostSummary[] }[] = []
  for (const post of posts) {
    const year = post.date.slice(0, 4)
    if (years.at(-1)?.year !== year) years.push({ year, posts: [] })
    years.at(-1)!.posts.push(post)
  }
  return years
}

export function countTags(posts: PostSummary[]) {
  const counts = new Map<string, number>()
  posts.forEach((p) =>
    p.tags.forEach((t) => {
      const tag = slugify(t)
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    })
  )
  return [...counts].sort((a, b) => b[1] - a[1])
}

export const hasTag = (post: PostSummary, tag: string) => post.tags.some((t) => slugify(t) === tag)

export const tagHref = (tag: string) => `/tags/${slugify(tag)}`

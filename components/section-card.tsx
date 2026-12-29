import Link from './link'
import { ReactNode } from 'react'

interface Props {
  title: string
  /** Where the whole section lives, linked at the bottom of the card. */
  more: { href: string; label: string }
  children: ReactNode
}

export default function SectionCard({ title, more, children }: Props) {
  return (
    <section className="rounded-3xl bg-neutral-100 p-6 dark:bg-gray-900 sm:p-8">
      <h2 className="text-xl font-medium">{title}</h2>
      {children}
      <Link href={more.href} className="quiet-link mt-8 inline-block">
        {more.label}
      </Link>
    </section>
  )
}

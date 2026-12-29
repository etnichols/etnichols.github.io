'use client'

import Link from './link'
import SearchButton from './search-button'
import ThemeSwitch from './theme-switch'
import headerNavLinks from '@/data/header-nav-links'
import siteMetadata from '@/data/site-metadata'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="flex items-center justify-between py-8 sm:py-12">
      <Link href="/" className="whitespace-nowrap font-medium">
        {siteMetadata.headerTitle}
      </Link>
      <nav className="flex items-center gap-4 sm:gap-5">
        {headerNavLinks.map(({ href, title }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className="text-neutral-500 hover:text-black aria-[current]:text-neutral-900 dark:text-neutral-400 dark:hover:text-white dark:aria-[current]:text-neutral-100"
          >
            {title}
          </Link>
        ))}
        <SearchButton />
        <ThemeSwitch />
      </nav>
    </header>
  )
}

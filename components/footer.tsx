import Link from './link'
import siteMetadata from '@/data/site-metadata'

const links: { title: string; href: string }[] = [
  { title: 'Email', href: `mailto:${siteMetadata.email}` },
  { title: 'GitHub', href: siteMetadata.github! },
  { title: 'LinkedIn', href: siteMetadata.linkedin! },
  { title: 'Twitter', href: siteMetadata.twitter! },
]

export default function Footer() {
  return (
    <footer className="py-12">
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {links.map(({ title, href }) => (
          <li key={title}>
            <Link
              href={href}
              className="text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  )
}

import Link from './link'
import siteMetadata from '@/data/site-metadata'

const socialLinks: { title: string; href: string }[] = [
  { title: 'Email', href: `mailto:${siteMetadata.email}` },
  { title: 'GitHub', href: siteMetadata.github! },
  { title: 'LinkedIn', href: siteMetadata.linkedin! },
  { title: 'Twitter', href: siteMetadata.twitter! },
]

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {socialLinks.map(({ title, href }) => (
        <li key={title}>
          <Link href={href} className="quiet-link">
            {title}
          </Link>
        </li>
      ))}
    </ul>
  )
}

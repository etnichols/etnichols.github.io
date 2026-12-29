import Link from './link'
import { featuredProjects } from '@/data/projects'

export default function FeaturedProjects() {
  return (
    <ul className="mt-6 space-y-6">
      {featuredProjects.map(({ title, description, href }) => (
        <li key={href}>
          <Link href={href} className="font-medium hover:underline">
            {title}
          </Link>
          <p className="text-neutral-500 dark:text-neutral-400">{description}</p>
        </li>
      ))}
    </ul>
  )
}

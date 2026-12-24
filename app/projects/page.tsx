import FeaturedProjects from '@/components/featured-projects'
import Link from '@/components/link'
import PageTitle from '@/components/page-title'
import { genPageMetadata } from 'app/seo'
import { pastProjects } from '@/data/projects'

export const metadata = genPageMetadata({
  title: 'Projects',
  description: 'Side projects by Evan Nichols',
})

export default function Page() {
  return (
    <>
      <PageTitle>Projects</PageTitle>
      <p className="mt-2 text-neutral-500 dark:text-neutral-400">
        Things I've built for fun, for friends, and for school.
      </p>
      <FeaturedProjects />
      <ul className="mt-14 space-y-6">
        {pastProjects.map(({ slug, title, year, description }) => (
          <li key={slug} className="grid gap-x-6 sm:grid-cols-[4rem_1fr]">
            <p className="tabular-nums text-neutral-500 dark:text-neutral-400">{year}</p>
            <div>
              <Link href={`/blog/${slug}`} className="font-medium hover:underline">
                {title}
              </Link>
              <p className="text-neutral-500 dark:text-neutral-400">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

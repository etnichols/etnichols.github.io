import { featuredProjects, pastProjects } from '@/data/projects'

import Card from '@/components/card'
import Link from '@/components/link'
import { PrototypePage } from '@/components/prototype/gate'
import PageTitle from '@/components/page-title'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description: 'Side projects by Evan Nichols',
})

export default function Page() {
  return (
    <PrototypePage view={{ page: 'projects' }}>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <PageTitle>Projects</PageTitle>
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
            Things I've built for fun, for friends, and for school.
          </p>
        </div>
        <div className="py-8">
          <div className="-m-4 flex flex-wrap">
            {featuredProjects.map((project) => (
              <Card key={project.href} {...project} />
            ))}
          </div>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {pastProjects.map(({ slug, title, year, description }) => (
            <li
              key={slug}
              className="space-y-2 py-8 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0"
            >
              <p className="text-base font-medium leading-6 text-gray-500 dark:text-gray-400">
                {year}
              </p>
              <div className="space-y-4 xl:col-span-3">
                <h2 className="text-2xl font-bold leading-8 tracking-tight">
                  <Link
                    href={`/blog/${slug}`}
                    className="text-gray-900 hover:text-primary-500 dark:text-gray-100 dark:hover:text-primary-400"
                  >
                    {title}
                  </Link>
                </h2>
                <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">{description}</p>
                <div className="text-base font-medium leading-6">
                  <Link
                    href={`/blog/${slug}`}
                    className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                    aria-label={`Read about ${title}`}
                  >
                    Read &rarr;
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </PrototypePage>
  )
}

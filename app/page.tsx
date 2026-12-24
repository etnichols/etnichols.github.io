import { buildTagCounts, getAllBlogs } from '@/lib/content/blog'
import { sortPosts, toPostListItems } from '@/lib/content/utils'

import FeaturedProjects from '@/components/featured-projects'
import FilterablePostList from '@/components/filterable-post-list'
import Link from '@/components/link'
import SocialLinks from '@/components/social-links'
import siteMetadata from '@/data/site-metadata'

export default async function Page() {
  const allBlogs = await getAllBlogs()

  return (
    <>
      <h1 className="sr-only">{siteMetadata.author}</h1>
      <p className="pb-6 pt-8 text-[1.75rem] leading-[1.3] tracking-[-0.01em] sm:pt-12 sm:text-[2rem]">
        {siteMetadata.intro}
      </p>
      <SocialLinks />
      <section className="mt-20">
        <h2 className="text-xl font-medium">Projects</h2>
        <FeaturedProjects />
        <Link href="/projects" className="quiet-link mt-6 inline-block">
          Older projects
        </Link>
      </section>
      <section className="mt-20">
        <h2 className="text-xl font-medium">Writing</h2>
        <FilterablePostList
          posts={toPostListItems(sortPosts(allBlogs))}
          tagCounts={buildTagCounts(allBlogs)}
        />
      </section>
    </>
  )
}

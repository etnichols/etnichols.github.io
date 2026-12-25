import { sortPosts, toPostListItems } from '@/lib/content/utils'

import FeaturedProjects from '@/components/featured-projects'
import PostList from '@/components/post-list'
import SectionCard from '@/components/section-card'
import SelfPortrait from '@/components/self-portrait'
import { getAllBlogs } from '@/lib/content/blog'
import siteMetadata from '@/data/site-metadata'

const RECENT_POSTS = 5

export default async function Page() {
  const posts = toPostListItems(sortPosts(await getAllBlogs()))

  return (
    <>
      <h1 className="sr-only">{siteMetadata.author}</h1>
      <SelfPortrait />
      <div className="mt-16 space-y-6">
        <SectionCard title="Projects" more={{ href: '/projects', label: 'All projects' }}>
          <FeaturedProjects />
        </SectionCard>
        <SectionCard title="Writing" more={{ href: '/blog', label: `All ${posts.length} posts` }}>
          <PostList posts={posts.slice(0, RECENT_POSTS)} />
        </SectionCard>
      </div>
    </>
  )
}

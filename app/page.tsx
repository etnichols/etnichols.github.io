import { getAllBlogs } from '@/lib/content/blog'
import { allCoreContent, sortPosts } from '@/lib/content/utils'
import { PrototypePage } from '@/components/prototype/gate'
import { toPostSummary } from '@/components/prototype/to-post-summary'
import MainContent from './main-content'

export default async function Page() {
  const allBlogs = await getAllBlogs()
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)

  return (
    <PrototypePage view={{ page: 'home', posts: posts.map(toPostSummary) }}>
      <MainContent posts={posts} />
    </PrototypePage>
  )
}

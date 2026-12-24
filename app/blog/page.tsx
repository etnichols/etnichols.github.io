import { buildTagCounts, getAllBlogs } from '@/lib/content/blog'
import { allCoreContent, sortPosts } from '@/lib/content/utils'
import { PrototypePage } from '@/components/prototype/gate'
import { toPostSummary } from '@/components/prototype/to-post-summary'
import ListLayoutWithTags from '@/layouts/list-layout-with-tags'
import { genPageMetadata } from 'app/seo'

const POSTS_PER_PAGE = 5

export const metadata = genPageMetadata({ title: 'Blog' })

export default async function BlogPage() {
  const allBlogs = await getAllBlogs()
  const tagCounts = buildTagCounts(allBlogs)
  const posts = allCoreContent(sortPosts(allBlogs))
  const pageNumber = 1
  const initialDisplayPosts = posts.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber
  )
  const pagination = {
    currentPage: pageNumber,
    totalPages: Math.ceil(posts.length / POSTS_PER_PAGE),
  }

  return (
    <PrototypePage view={{ page: 'writing', posts: posts.map(toPostSummary) }}>
      <ListLayoutWithTags
        posts={posts}
        initialDisplayPosts={initialDisplayPosts}
        pagination={pagination}
        title="All Posts"
        tagCounts={tagCounts}
      />
    </PrototypePage>
  )
}

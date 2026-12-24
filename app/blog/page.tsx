import { buildTagCounts, getAllBlogs } from '@/lib/content/blog'
import { sortPosts, toPostListItems } from '@/lib/content/utils'

import FilterablePostList from '@/components/filterable-post-list'
import PageTitle from '@/components/page-title'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Writing' })

export default async function BlogPage() {
  const allBlogs = await getAllBlogs()

  return (
    <>
      <PageTitle>Writing</PageTitle>
      <FilterablePostList
        posts={toPostListItems(sortPosts(allBlogs))}
        tagCounts={buildTagCounts(allBlogs)}
      />
    </>
  )
}

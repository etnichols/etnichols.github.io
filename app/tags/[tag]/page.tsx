import { buildTagCounts, getAllBlogs } from '@/lib/content/blog'
import { sortPosts, toPostListItems } from '@/lib/content/utils'
import Link from '@/components/link'
import PageTitle from '@/components/page-title'
import PostList from '@/components/post-list'
import { Metadata } from 'next'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/site-metadata'
import { slug } from 'github-slugger'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const { tag: tagParam } = await params
  const tag = decodeURI(tagParam)
  return genPageMetadata({
    title: tag,
    description: `${siteMetadata.title} ${tag} tagged content`,
    alternates: {
      canonical: './',
      types: {
        'application/rss+xml': `${siteMetadata.siteUrl}/tags/${tag}/feed.xml`,
      },
    },
  })
}

export const generateStaticParams = async () => {
  const allBlogs = await getAllBlogs()
  const tagCounts = buildTagCounts(allBlogs)
  return Object.keys(tagCounts).map((tag) => ({ tag }))
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag: tagParam } = await params
  const tag = decodeURI(tagParam)
  const allBlogs = await getAllBlogs()
  const posts = allBlogs.filter((post) => post.tags.some((t) => slug(t) === tag))

  return (
    <>
      <PageTitle>Writing about {tag}</PageTitle>
      <Link href="/blog" className="quiet-link mt-3 inline-block">
        See all writing
      </Link>
      <PostList posts={toPostListItems(sortPosts(posts))} />
    </>
  )
}

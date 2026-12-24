import { escape } from 'pliny/utils/htmlEscaper.js'
import { getAllBlogs } from '@/lib/content/blog'
import type { BlogDoc } from '@/lib/content/types'
import { sortPosts } from '@/lib/content/utils'
import siteMetadata from '@/data/site-metadata'

// Render once at build time, like the blog pages.
export const dynamic = 'force-static'

const { siteUrl, title, author, language } = siteMetadata

function renderItem(post: BlogDoc): string {
  const url = escape(`${siteUrl}/${post.path}`)
  return [
    '    <item>',
    `      <title>${escape(post.title)}</title>`,
    `      <link>${url}</link>`,
    `      <guid>${url}</guid>`,
    ...(post.summary ? [`      <description>${escape(post.summary)}</description>`] : []),
    `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
    `      <dc:creator>${escape(author)}</dc:creator>`,
    ...post.tags.map((tag) => `      <category>${escape(tag)}</category>`),
    '    </item>',
  ].join('\n')
}

export async function GET() {
  // Unlike the pages, the feed leaves drafts out in development too.
  const posts = sortPosts((await getAllBlogs()).filter((post) => post.draft !== true))

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escape(title)}</title>
    <link>${siteUrl}/blog</link>
    <description>${escape(`Posts by ${author}`)}</description>
    <language>${language}</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${posts.map(renderItem).join('\n')}
  </channel>
</rss>
`

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}

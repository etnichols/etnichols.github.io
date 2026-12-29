'use client'

import PostList, { type PostListItem } from './post-list'

import { slug } from 'github-slugger'
import { useState } from 'react'

interface Props {
  posts: PostListItem[]
  /** Number of posts per tag slug. */
  tagCounts: Record<string, number>
}

export default function FilterablePostList({ posts, tagCounts }: Props) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const tags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])
  const visiblePosts = selectedTag
    ? posts.filter((post) => post.tags.some((tag) => slug(tag) === selectedTag))
    : posts

  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1" role="group" aria-label="Filter by tag">
        {[null, ...tags].map((tag) => (
          <button
            key={tag ?? 'all'}
            onClick={() => setSelectedTag(tag)}
            aria-pressed={selectedTag === tag}
            className="text-neutral-500 underline-offset-4 hover:text-black aria-pressed:text-neutral-900 aria-pressed:underline dark:text-neutral-400 dark:hover:text-white dark:aria-pressed:text-neutral-100"
          >
            {tag ?? 'All'}
          </button>
        ))}
      </div>
      <PostList posts={visiblePosts} />
    </>
  )
}

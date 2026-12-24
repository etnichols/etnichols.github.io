import PageTitle from '@/components/page-title'
import { ReactNode } from 'react'
import SocialLinks from '@/components/social-links'

export default function AuthorLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageTitle>About</PageTitle>
      <div className="prose mb-10 mt-6 max-w-none dark:prose-invert">{children}</div>
      <SocialLinks />
    </>
  )
}

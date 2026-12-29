import Image from 'next/image'
import Link from '@/components/link'
import PageTitle from '@/components/page-title'

export default function NotFound() {
  return (
    <>
      <PageTitle>Page not found</PageTitle>
      <Image src="/oh-naw.jpg" alt="" width={200} height={200} className="my-6" />
      <Link href="/" className="quiet-link">
        Back to homepage
      </Link>
    </>
  )
}

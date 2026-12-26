import 'css/tailwind.css'
import 'pliny/search/algolia.css'

import { SearchConfig, SearchProvider } from 'pliny/search'

import { Analytics as AnalyticsVercel } from '@vercel/analytics/react'
import { Google_Sans, Google_Sans_Code } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import Footer from '@/components/footer'
import Header from '@/components/header'
import { Metadata } from 'next'
import { ThemeProviders } from './theme-providers'
import siteMetadata from '@/data/site-metadata'

const googleSans = Google_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-sans',
})

const googleSansCode = Google_Sans_Code({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-sans-code',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteMetadata.language}
      className={`${googleSans.variable} ${googleSansCode.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <link rel="apple-touch-icon" sizes="76x76" href="/static/favicons/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/static/favicons/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/static/favicons/favicon-16x16.png" />
      <link rel="manifest" href="/static/favicons/site.webmanifest" />
      <link rel="mask-icon" href="/static/favicons/safari-pinned-tab.svg" color="#5bbad5" />
      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000" />
      <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
      <body className="bg-white font-sans text-neutral-900 antialiased dark:bg-gray-950 dark:text-neutral-100">
        <ThemeProviders>
          <AnalyticsVercel />
          <GoogleAnalytics gaId="G-DQFY5V3V0V" />
          <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
            <div className="mx-auto flex min-h-screen max-w-[42rem] flex-col px-6 text-[17px] leading-7">
              <Header />
              <main className="flex-1 pb-16">{children}</main>
              <Footer />
            </div>
          </SearchProvider>
        </ThemeProviders>
      </body>
    </html>
  )
}

import 'css/tailwind.css'
import 'pliny/search/algolia.css'

import { SearchConfig, SearchProvider } from 'pliny/search'

import { Analytics as AnalyticsVercel } from '@vercel/analytics/react'
import { Google_Sans, Google_Sans_Code, Space_Grotesk } from 'next/font/google'
import Footer from '@/components/footer'
import { GoogleAnalytics } from '@next/third-parties/google'
import Header from '@/components/header'
import { Metadata } from 'next'
import { PrototypeChrome } from '@/components/prototype/gate'
import SectionContainer from '@/components/section-container'
import { ThemeProviders } from './theme-providers'
import siteMetadata from '@/data/site-metadata'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
})

const googleSans = Google_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-sans',
  weight: ['400', '500', '700'],
})

const googleSansCode = Google_Sans_Code({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-sans-code',
  weight: ['400', '500'],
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
      className={`${spaceGrotesk.variable} ${googleSans.variable} ${googleSansCode.variable} scroll-smooth`}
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
      <body className="bg-white text-black antialiased dark:bg-gray-950 dark:text-white">
        <ThemeProviders>
          <AnalyticsVercel />
          <GoogleAnalytics gaId="G-DQFY5V3V0V" />
          <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
            <PrototypeChrome
              current={
                <SectionContainer>
                  <div className="flex h-screen flex-col justify-between font-sans">
                    <Header />
                    <main className="mb-auto">{children}</main>
                    <Footer />
                  </div>
                </SectionContainer>
              }
            >
              {children}
            </PrototypeChrome>
          </SearchProvider>
        </ThemeProviders>
      </body>
    </html>
  )
}

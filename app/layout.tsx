import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://caniheitit.com'),
  title: {
    default: 'CanIHeatIt — The Food Reheating Guide',
    template: '%s | CanIHeatIt',
  },
  description:
    'Discover the best way to reheat any food in any appliance. Step-by-step guides with temperatures, times, safety tips, and ratings for 1000+ food + method combinations.',
  keywords: ['reheat food', 'can you reheat', 'how to reheat', 'reheating guide', 'food safety'],
  authors: [{ name: 'CanIHeatIt' }],
  openGraph: {
    siteName: 'CanIHeatIt',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect for Google Fonts if you add them later */}
        {/* <link rel="preconnect" href="https://fonts.googleapis.com" /> */}

        {/* Google AdSense — replace with your publisher ID */}
        {/* <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXX"
          crossOrigin="anonymous"
        /> */}
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

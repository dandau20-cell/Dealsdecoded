import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { GoogleTagManagerScript, GoogleTagManagerNoScript } from '@/components/GoogleTagManager'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dealsdecoded.com'),
  title: {
    default: 'DealsDecoded — Smart Savings Guides for Every Category',
    template: '%s | DealsDecoded',
  },
  description: 'DealsDecoded helps consumers find real savings on home, finance, health, insurance, auto, and travel. Research-backed guides, honest comparisons, and practical money-saving tips.',
  keywords: ['deals', 'savings', 'insurance comparison', 'home savings', 'auto deals', 'travel deals', 'finance tips', 'money saving'],
  authors: [{ name: 'DealsDecoded Editorial Team' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'DealsDecoded',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@DealsDecoded',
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
        <GoogleTagManagerScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="flex flex-col min-h-screen bg-site-bg">
        <GoogleTagManagerNoScript />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

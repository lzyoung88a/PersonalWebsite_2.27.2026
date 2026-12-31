import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { ThemeColor } from './theme-color'
import { PERSONAL_INFO, SITE_URL } from './data'
import { Analytics } from '@vercel/analytics/next'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  title: {
    default: PERSONAL_INFO.name.english,
    template: `%s | ${PERSONAL_INFO.name.english}`,
  },
  description: `${PERSONAL_INFO.name.english}'s personal website.`,
  openGraph: {
    title: PERSONAL_INFO.name.english,
    description: `${PERSONAL_INFO.name.english} — M.S. student in Information Science at UT Austin, working on computational HCI and human augmentation.`,
    url: SITE_URL,
    siteName: PERSONAL_INFO.name.english,
    images: ['/preview.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PERSONAL_INFO.name.english,
    description: `${PERSONAL_INFO.name.english} — M.S. student in Information Science at UT Austin, working on computational HCI and human augmentation.`,
    images: ['/preview.png'],
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
}

const geist = localFont({
  src: [
    { path: '../public/fonts/geist-400.woff2', weight: '400' },
    { path: '../public/fonts/geist-500.woff2', weight: '500' },
    { path: '../public/fonts/geist-600.woff2', weight: '600' },
  ],
  variable: '--font-geist',
})

const geistMono = localFont({
  src: [{ path: '../public/fonts/geist-mono-400.woff2', weight: '400' }],
  variable: '--font-geist-mono',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-background tracking-tight antialiased`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <ThemeColor />
          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-geist)]">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: 'Kurt Jakes Andrei Butay | Full Stack Developer',
  description: 'Full-stack developer and IT student passionate about building modern web and mobile applications.',
  keywords: ['full stack developer', 'IT student', 'web developer', 'laravel', 'flutter', 'next.js'],
  authors: [{ name: 'Kurt Jakes Andrei Butay' }],
  openGraph: {
    title: 'Kurt Jakes Andrei Butay | Full Stack Developer',
    description: 'Full-stack developer and IT student passionate about building modern web and mobile applications.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kurt Jakes Andrei Butay | Full Stack Developer',
    description: 'Full-stack developer and IT student passionate about building modern web and mobile applications.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

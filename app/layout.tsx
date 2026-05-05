import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/providers/language-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AnnouncementBar } from '@/components/announcement-bar'
import { FreeMeetingPopup } from '@/components/free-meeting-popup'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'AMEAN Space | Dijital Ajans - Web, Pazarlama, AI',
  description: 'Yazılım geliştirme, dijital pazarlama ve AI otomasyonu ile işletmenizi bir üst seviyeye taşıyoruz. Web uygulamaları, Google Ads, Meta Ads, SEO ve daha fazlası.',
  generator: 'AMEAN Space',
  keywords: ['web geliştirme', 'dijital pazarlama', 'google ads', 'meta ads', 'seo', 'ai otomasyon', 'yazılım', 'web uygulaması'],
  authors: [{ name: 'AMEAN Space' }],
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
  openGraph: {
    title: 'AMEAN Space | Dijital Ajans',
    description: 'Yazılım geliştirme, dijital pazarlama ve AI otomasyonu ile işletmenizi bir üst seviyeye taşıyoruz.',
    type: 'website',
    locale: 'tr_TR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LanguageProvider>
            <AnnouncementBar />
            <Navbar />
            <FreeMeetingPopup />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

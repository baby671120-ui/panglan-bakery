import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans_TC, Noto_Serif_TC } from 'next/font/google'
import './globals.css'

const notoSansTC = Noto_Sans_TC({
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-tc',
  display: 'swap',
  preload: false,
})

const notoSerifTC = Noto_Serif_TC({
  weight: ['500', '700'],
  variable: '--font-noto-serif-tc',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: '胖蘭烘焙｜用甜點記錄每一份幸福',
  description:
    '胖蘭烘焙作品集：手工造型餅乾、馬林糖創作、手作鳳梨酥與各式手作甜點。用心學習、細心製作，讓每一份手作甜點都有溫度。',
  generator: 'v0.app',
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8f2ea',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh-Hant-TW"
      className={`${notoSansTC.variable} ${notoSerifTC.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Hacking Your Mind to Manifest Money Easily | Mindset Reprogramming Guide',
  description: 'Turn your mind into your greatest asset—then let your bank account follow. A practical guide to identify money beliefs, break limiting patterns, and install empowering money programming.',
  keywords: ['mindset', 'money beliefs', 'prosperity', 'abundance', 'mental reprogramming', 'wealth mindset'],
  openGraph: {
    title: 'Hacking Your Mind to Manifest Money Easily',
    description: 'A practical guide to identify money beliefs, break limiting patterns, and install empowering money programming through repetition-based reconditioning.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hacking Your Mind to Manifest Money Easily',
    description: 'Turn your mind into your greatest asset—then let your bank account follow.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

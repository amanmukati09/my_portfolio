import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aman Mukati — AI/ML Engineer',
  description: 'Neural portfolio of Aman Mukati. Kaggle Expert. AWS ML Certified.',
  keywords: ['AI', 'ML', 'Engineer', 'Kaggle', 'AWS', 'Portfolio', 'Deep Learning'],
  authors: [{ name: 'Aman Mukati' }],
  openGraph: {
    title: 'Aman Mukati — AI/ML Engineer',
    description: 'Neural portfolio. Not your average site.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

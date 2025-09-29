import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HemostOD - Engineering Platelets to Save Lives',
  description: 'HemostOD develops next-generation diagnostics using single-cell analysis and manufactures universal platelets for medical applications.',
  keywords: 'platelets, biotech, medical technology, diagnostics, HemostOD',
  authors: [{ name: 'HemostOD' }],
  openGraph: {
    title: 'HemostOD - Engineering Platelets to Save Lives',
    description: 'Developing universal platelets and next-generation diagnostics',
    url: 'https://hemostod.com',
    siteName: 'HemostOD',
    type: 'website',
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

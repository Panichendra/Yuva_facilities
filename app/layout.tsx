import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Yuva Security and Facility Management Services | Integrated Solutions',
  description: 'Premium facility management and security services. PSARA Licensed, providing security, housekeeping, electrical maintenance, plumbing, fire safety, and technical facility management across India.',
  verification: {
    google: '9l87k4I23Hf9ZdEkagGvhBYqZ2EPL4or16FrKFUPGQg'
  },
  keywords: ['facility management', 'security services', 'housekeeping', 'electrical maintenance', 'PSARA licensed', 'corporate services', 'India'],
  authors: [{ name: 'Yuva Security and Facility Management Services' }],
  openGraph: {
    title: 'Yuva Security and Facility Management Services | Integrated Solutions',
    description: 'Premium facility management and security services. PSARA Licensed, providing comprehensive solutions across India.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

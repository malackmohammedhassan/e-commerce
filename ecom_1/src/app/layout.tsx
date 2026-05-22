import type { Metadata } from 'next'
import '@/styles/globals.css'
import { Header, Footer } from '@/components/layout'
import { LenisProvider } from '@/components/motion'

export const metadata: Metadata = {
  title: 'REVUP | Premium Fashion Brand',
  description: 'Bold designs, timeless quality. Premium fashion for the modern generation.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-text antialiased">
        <LenisProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
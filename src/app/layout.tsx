import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AHDER - Real-Time Chat',
  description: 'Next-generation real-time messaging platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-razer-black antialiased">{children}</body>
    </html>
  )
}

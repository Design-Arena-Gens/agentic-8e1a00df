import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Esports Hub - Connect, Compete, Conquer',
  description: 'The ultimate platform for esports players to connect, find teams, and compete.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

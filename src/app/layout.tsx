import './globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'AI Visual Learning Platform',
  description: 'AI Visual Learning Platform built with Next.js App Router and TypeScript',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

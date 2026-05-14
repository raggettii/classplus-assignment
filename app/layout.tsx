import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ClassPlus Assignment',
  description: 'Create personalized greeting cards',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Snake — OpenClaw Demo',
  description: 'Snake game migrated to Next.js + TypeScript'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

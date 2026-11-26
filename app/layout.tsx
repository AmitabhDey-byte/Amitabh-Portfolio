import type { ReactNode } from 'react'
import '@fontsource/dm-mono/latin-400.css'
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-600.css'
import './globals.css'

export const metadata = {
  title: 'Amitabh Dey — Robotics, AI & Full-Stack Development',
  description: 'Explore Midori, BIJA-150M-BASE, and NAZAR ScamShield, selected robotics, machine learning, and software projects by Amitabh Dey.',
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}

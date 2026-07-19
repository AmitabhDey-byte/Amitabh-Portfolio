import type { ReactNode } from 'react'
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import './globals.css'

export const metadata = {
  title: 'Amitabh Dey — AI, Full-stack & Web3 Builder',
  description: 'Portfolio of Amitabh Dey: AI systems, full-stack products, machine learning, and Stellar dApps.'
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}

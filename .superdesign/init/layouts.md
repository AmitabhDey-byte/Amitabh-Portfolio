# Shared Layouts

## RootLayout

- Source: `app/layout.tsx`
- Description: Next.js root layout that loads the global stylesheet and wraps every route.

```tsx
import type { ReactNode } from 'react'
import './globals.css'

export const metadata = { title: 'Amitabh - Builder, designer, curious human', description: 'Amitabh portfolio' }

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
```

The fixed top navigation and footer are rendered inline in `app/page.tsx`.

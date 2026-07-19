# Routes

| URL | Entry | Layout | Summary |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | `app/layout.tsx` | Scroll-driven portfolio with hero, about, work, certificates, writing, music, contact form, and social links. |
| `/_not-found` | `app/not-found.tsx` | `app/layout.tsx` | Branded 404 state. |
| Error boundary | `app/error.tsx` | `app/layout.tsx` | Branded runtime recovery state. |
| Loading boundary | `app/loading.tsx` | `app/layout.tsx` | Branded loading state. |

Routing uses the Next.js App Router. There is no separate router configuration.

# Page Dependency Trees

## / (Portfolio)

Entry: `app/page.tsx`

Dependencies:

- `app/layout.tsx`
  - `app/globals.css`
    - `static/style.css`
- `public/media/dandelions.mp3`

`app/page.tsx` has no local component imports. The topbar, music player, project cards, certificate rows, writing cards, contact form, social links, and footer are implemented in the page file.

## Loading

Entry: `app/loading.tsx`

Dependencies:

- `app/layout.tsx`
  - `app/globals.css`
    - `static/style.css`

## Not Found

Entry: `app/not-found.tsx`

Dependencies:

- `next/link`
- `app/layout.tsx`
  - `app/globals.css`
    - `static/style.css`

## Error

Entry: `app/error.tsx`

Dependencies:

- `app/layout.tsx`
  - `app/globals.css`
    - `static/style.css`

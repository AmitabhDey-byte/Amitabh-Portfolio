# Extractable Components

No cross-page layout or primitive components currently exist as separate source files.

## MusicPlayer

- Source: `app/page.tsx`
- Category: basic
- Description: Featured-song player with artwork, track metadata, and play/pause state.
- Extractable props: none
- Hardcoded: Dandelions track source, track copy, artwork letter, classes, and button labels

## TopBar

- Source: `app/page.tsx`
- Category: layout
- Description: Fixed portfolio navigation with brand, section anchors, and availability status.
- Extractable props: activeItem, workHref, aboutHref, writingHref, contactHref
- Hardcoded: brand copy, status copy, section labels, and classes

## Footer

- Source: `app/page.tsx`
- Category: layout
- Description: Compact portfolio footer with year, maker line, and back-to-top link.
- Extractable props: homeHref
- Hardcoded: year, maker copy, labels, and classes

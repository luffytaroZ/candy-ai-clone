# Candy.ai Homepage Clone Design

## Intent

Build a close, responsive copy of the public Candy.ai homepage. It should look and move like the current guest homepage and be easy to deploy.

## Goals

- Match the dark plum background, pink accent, Poppins type, spacing, and rounded cards.
- Rebuild the fixed desktop sidebar and compact mobile top bar.
- Rebuild the six-slide hero with auto rotation, dots, and arrow controls.
- Show the featured-character filters and a responsive row of real character cards.
- Match the FAQ, long text sections, final CTA, and footer.
- Keep the page useful at 390px, 768px, and 1440px widths.
- Pass lint, type checks, tests, and a production build before deployment.

## Non-goals

- Logged-in chat, payments, image generation, video generation, or account storage.
- Candy.ai backend APIs.
- Extra routes beyond the public homepage.

## Constraints

- Use Next.js, React, TypeScript, and plain CSS.
- Use public page content and public CDN assets captured from the live page.
- Do not use visible browser control.
- Make several local commits, then make only one production deployment near the end.

## Approaches

1. Copy the returned server HTML and CSS. This would be visually close but hard to maintain and tied to Rails/Turbo behavior.
2. Rebuild the page as focused React components while using the real public assets and copy. This keeps the look while making interactions and deployment reliable. Chosen.
3. Make a loose visual mockup. This is faster but does not meet the exact-clone goal.

## Structure

- `src/app/page.tsx` assembles the homepage.
- `src/components/navigation.tsx` owns desktop and mobile navigation.
- `src/components/hero-carousel.tsx` owns the six campaign slides.
- `src/components/character-gallery.tsx` owns search, filters, and cards.
- `src/components/content-sections.tsx` owns FAQ, SEO copy, CTA, and footer.
- `src/data/site-data.ts` keeps copy and asset paths in one place.
- `src/app/globals.css` contains exact tokens, responsive layout, and interaction styling.

## Behavior

- Hero starts on slide one, rotates every six seconds, pauses when hovered, and supports dots and arrows.
- Character search filters by name and description. Pills update the active visual state.
- Character cards scale slightly on desktop hover.
- FAQ rows open and close.
- Mobile navigation becomes a fixed-height top bar and the desktop sidebar is hidden.

## Builder Decisions

- External guest actions open a small sign-up modal inside the clone so links do not lead away.
- Character media uses still poster images instead of auto-loading every preview video. This preserves the first paint and card look.
- The production host will be selected from the accounts already available through the command line.


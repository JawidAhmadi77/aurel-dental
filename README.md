# AUREL DENTAL

A cinematic luxury dental clinic website — a demo brand I designed and built
to show what a premium clinic site can look like.

**Live demo:** https://jawid-aurel-dental.vercel.app

> AUREL DENTAL is a demo brand, not a real clinic. No real doctors, reviews,
> prices or medical claims are presented as fact anywhere on the site.

## What's inside

- Homepage with a hand-built 3D tooth, luxury motion and editorial layout
- Pages for About, Services (with a detail page per service), Doctors,
  Smile Gallery, Technology, Reviews, Journal and Contact
- Booking flow and an admin view
- A full design-system page (`/design-system`) documenting the brand,
  colours, typography and components
- Real photography and own-colour icons throughout

## Stack

- React 19 + TypeScript (strict) + Vite 6
- Lucide React icons, Lenis smooth scrolling
- Custom CSS design system — one stylesheet per area (home, pages,
  navigation, motion, luxury layer)
- Motion hand-built with hooks and `IntersectionObserver`;
  `prefers-reduced-motion` respected

## Run it locally

```bash
npm install
npm run dev        # local development
npm run typecheck  # TypeScript check
npm run lint       # ESLint
npm run test       # Vitest smoke tests
npm run build      # typecheck + production build to dist/
npm run check      # full gate: typecheck + lint + test + build
```

## Structure

```text
src/
  components/aurel/   logo, 3D tooth, page shell, navigation
  pages/              home, inner pages, booking, admin, design system
  data/               all site content in one place
  styles/             base + per-area stylesheets
public/aurel/         clinic photography
```

Built by Jawid Hakimi — https://jawid-hakimi-portfolio.vercel.app

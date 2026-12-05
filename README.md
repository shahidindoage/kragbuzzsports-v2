# KragBuzz

Marketing site for the KragBuzz portfolio, built with React, Vite, TypeScript and
React Router. Uses npm (no bun).

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production into dist/
npm run preview  # preview the production build
```

## Project structure

```
public/                 Static files served as-is (favicon)
src/
  assets/               Images, grouped by purpose (brand, hero, portfolio, ...)
  components/
    ui/                 Generic reusable building blocks (Button, Container, PageHero, ...)
    layout/             Site chrome shared by every page (header, footer, layout)
    home/               Sections that make up the home page
    what-we-do/         Sections that make up the What we do page
    about/              Sections that make up the About page
    team/               Sections that make up the Team page
    infrastructure/     Sections that make up the Infrastructure page
    retail/             Sections that make up the Kragbuzz Retail page
    kragfit/            Sections that make up the Kragfit page
    sports-management/  Sections that make up the Sports Management page
    video/              Sections that make up the Video page
    media/              Sections that make up the Media page
    news/               Sections that make up the News & Events page
    contact/            Sections that make up the Contact Us page
    kb-communications/  Sections that make up the KB Communications page
    ar-stampings/       Sections that make up the A.R. Stampings page
    tip-top/            Sections that make up the Tip Top Paint Brushes page
    anju-gupta/         Sections that make up the Anju Gupta’s Art & Craft Studio page
  data/                 Content and links, kept out of the components
  hooks/                Small React hooks
  lib/                  Small helpers
  pages/                Route-level pages
  styles/               Global stylesheet (tokens, reset, shared blocks)
```

## Conventions

- Each component owns a co-located CSS file with the same name (`Hero.tsx` + `Hero.css`).
- Design tokens (colors, fonts) are CSS variables defined in `src/styles/global.css`.
- Every page starts with the `PageHero` banner and is wrapped in `<main id="main-content">`.
- Call `useDocumentTitle` in each page to set the browser tab title.

## Adding a page

1. Create the page in `src/pages/` and start it with `<PageHero>`.
2. Register the route in `src/App.tsx`, inside the `SiteLayout` route.
3. Link to it from `src/data/site.ts` (links starting with `/` are handled by the router).

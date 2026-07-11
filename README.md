# Suchona Labs — Landing Page

Premium marketing site for **Suchona Labs**, a software agency building AI-powered digital products.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **TailwindCSS v4** (CSS-first theming via `@theme`)
- **Framer Motion** (subtle scroll and entrance animations)
- **Lucide React** (icons) + custom brand SVG icons
- Custom reusable components (`Button`, `SectionHeader`, `SuchonaMark`, …)

## Sections

1. Sticky navigation with mobile menu and Solutions dropdown
2. Hero — animated headline, orange glow shard, dual CTAs
3. Trusted technologies band (11 tech logos)
4. Services grid (8 cards)
5. Why Choose Us + stats band
6. Development process timeline (Discover → Support)
7. Featured projects (3 cards with custom visuals)
8. Testimonials (3 cards)
9. Call to action panel
10. Multi-column footer

## Local development

```bash
npm install
npm run dev              # http://localhost:3000
npm run build && npm run start   # production
```

## Folder structure

```
src/
├─ app/
│  ├─ globals.css        Design tokens, custom utilities, animations
│  ├─ layout.tsx         Metadata, fonts, root layout
│  └─ page.tsx           Composes all sections
├─ components/
│  ├─ sections/          Hero, Services, Work, Process, Testimonials, Cta, …
│  └─ shared/            Navigation, Footer, Button, Mark, icons
└─ lib/
   └─ utils.ts           cn() helper
```

## Theming

The orange palette (`#ff6a00`) is defined as a CSS variable and exposed through Tailwind tokens (`bg-primary`, `text-primary`, etc.) inside `globals.css`. Adjust the value there to rebrand.

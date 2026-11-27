# MMSE Lab website

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Static, ready for Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit content

Everything you'd change is in **`src/content/site.ts`**: lab details, hero figures, About us text,
membranes and their specifications, applications, projects, water testing services, instruments,
people, publications, events, internships, contact details and nav links. The content comes from
the lab's brochure, flyer, water-testing sheet, event posters and previous website.

- **Images** are in `public/images/` (logos, membranes, events). Project images are set with `image` on each project.
- **Videos** are in `public/media/`: the looping lab video in About us and the water-testing training video.
- **PI photo**: put it in `public/images/people/` and set `pi.image` (4:5 portrait). Until then, initials are shown.
- **New project**: add an entry to `projects` with a unique `slug`. Its page is created at `/projects/<slug>`.

## Contact form

By default the form opens the visitor's email app, addressed to `lab.contact.email`.
To receive messages directly instead, create a form endpoint (Formspree, Web3Forms, etc.) and set
`NEXT_PUBLIC_FORM_ENDPOINT` in Vercel's environment variables.

## Design

- Dark theme. Colours are CSS variables at the top of `src/app/globals.css` (Baltic Blue, Slate Grey,
  Powder Blue, Dark Teal, Stormy Teal), exposed to Tailwind as `bg-powder`, `text-head`, `bg-surface`, etc.
- Font: Hanken Grotesk (`src/app/layout.tsx`). The text scale is set to 1.2x the Tailwind default in `globals.css`.
- Motion: fixed hero background with drifting lattice, travelling electrons, glowing rings and pointer parallax;
  counting-up hero figures; headings whose underline draws in; cards and sections that fade in on scroll;
  the spectrum divider drawing itself; the lab video playing only while on screen.
- Hero lattice: `src/components/Lattice.tsx`. Spectrum divider: `src/components/Spectrum.tsx`.
- All motion is switched off for visitors who prefer reduced motion.

## Deploy

Push to GitHub, then import the repo at vercel.com/new. No settings needed.

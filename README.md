# Rishabh & Sakshi — Wedding Invitation

A cinematic, mobile-first digital Indian wedding invitation for Rishabh & Sakshi.

## Photo update included

The project now includes all 11 photo placements:
- Bride portrait (`public/photos/bride.jpg`)
- Groom portrait (`public/photos/groom.jpg`)
- Couple portrait (`public/photos/couple.jpg`)
- Eight illustrated ceremony images in `public/photos/events/` for Tika-Godi & Faldaan, Bhaktamar Ji Path, Mahila Sangeet, Dev Darshan, Chadhawa, Panigrahan Sanskar, Baraat, and Aashirwad Samaroh.

The ceremony images are coordinated wedding illustrations, not documentary photographs. The three supplied portraits/illustrations are used for the bride, groom and couple sections.

## Technology

TanStack Start, React 19, Vite, Tailwind CSS 4, custom CSS, and Netlify.

## Run locally

Requires Node.js 24 (see `.nvmrc` / `netlify.toml`) and pnpm.

```bash
pnpm install
pnpm build
```

## Deploy to the existing Netlify site

If the site is connected to GitHub, commit and push this project to the same connected repository and production branch; Netlify will build and publish it. If you use manual deployment, build the project first and deploy the generated `dist/client` output using the deployment method configured for this TanStack Start project. Do not upload this source ZIP as if it were a prebuilt static site.

## Editing content and photos

- Text, dates, event details and image paths: `src/config/wedding.ts`
- Portraits: `public/photos/`
- Ceremony illustrations: `public/photos/events/`
- Main visual styling: `src/invitation.css`

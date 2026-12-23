# Uranus Cortex

Uranus Cortex is being prepared on Cloudflare Workers.

## Frontend foundation

- React + TypeScript
- Vite 8
- IBM Carbon React (`@carbon/react`)
- Dart Sass
- Carbon styles are loaded from `src/styles/index.scss`

## Requirements

- Node.js 22.12 or newer
- npm

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the development server
- `npm run typecheck` — run TypeScript checks
- `npm run build` — type-check and create a production build

## Design-system policy

Carbon is the base design system. Uranus Cortex-specific tokens, themes,
component rules, and visual decisions must be documented before page work.

The application root intentionally renders no UI. Page development is not
part of this foundation setup.

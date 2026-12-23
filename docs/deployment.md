# Homepage deployment

The forged-wheel factory homepage is deployed as a static site on Cloudflare Pages.

- Project: `uranus-cortex`
- Production branch: `feature/forged-wheel-factory-homepage`
- Build command: `npm install && npm run build`
- Output directory: `dist`
- Public URL: `https://uranus-cortex.pages.dev`

This project is intentionally separate from the existing `uranus` Worker and its database bindings. The homepage branch is not merged into `main`.

The current release is a concept preview. Replace the temporary wordmark, placeholder inquiry email, generic company copy, and stock photography with approved company information before treating the site as the final corporate homepage.

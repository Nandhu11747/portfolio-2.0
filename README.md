# Nandagopal R. — Portfolio

React + Vite + Framer Motion + Lucide. Fonts (Playfair Display, Inter) are bundled locally.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Things to personalise

| What | Where |
| --- | --- |
| Your photo | Drop `portrait.jpg` (or .png / .webp) into `src/assets/` — it replaces the placeholder in Hero and About automatically |
| LinkedIn URL | `src/data/content.js` → `site.linkedin` (currently points to linkedin.com) |
| Project links, copy, timeline | `src/data/content.js` |
| Real project screenshots | Replace the `<Preview />` drawings in `src/components/Projects.jsx` with `<img>` tags |
| Colours | CSS variables at the top of `src/styles/global.css` |

## Notes

- The contact form has no backend. Valid submissions open the visitor's email app with the message pre-filled (mailto).
- Animations respect `prefers-reduced-motion`; the cursor, parallax and floating chips are disabled on touch/mobile.
- Brand glyphs come from simple-icons (CC0); VS Code uses a Lucide icon and LinkedIn a small custom mark.

# Trio Vision Trading website

Corporate website for TRIO VISION TRADING (TVT), built with React and Vite.

*From Sourcing to Brands, for Everyday Living.*

## Run it locally

```powershell
npm install
npm run dev
```

Then open http://localhost:5173.

## Build for hosting

```powershell
npm run build
```

The finished site is written to `dist/`. Upload that folder to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Where to change things

| What | File |
| --- | --- |
| All text, phone, WhatsApp, email, brand names, photos | `src/content.js` |
| Colours, fonts, spacing, layout | `src/styles.css` |
| Logos and browser tab icon | `public/brand/` |
| Page sections | `src/sections/` |

Photos are free images from [Unsplash](https://unsplash.com/license). Replace them with your own by changing the image ids in `src/content.js`.

## Brand reference

- `docs/business-brief.md`: company information, values, audiences and design direction
- `docs/brand-story.pdf`: the story behind the identity and the approved logo

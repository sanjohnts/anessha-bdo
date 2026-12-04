# Aneesha Anilkumar · Business Development Manager, e-Mithram

A one-page website for people who want to open an e-Mithram franchise
(Janasevana Kendram / digital service centre) in Kerala.

## What's here

| Path | What it is |
| --- | --- |
| `aneesha-bdo-single-file.html` | The finished website as **one file** (photo and brochure included). Double-click to open, or send it to anyone. |
| `my-react-app/` | The source code (React + Vite). Edit the site here. |
| `my-react-app/src/content.js` | **All the text on the site.** Change wording, phone number, services and FAQs here. |
| `my-react-app/public/` | Aneesha's photo, the franchise brochure PDF and its cover image. |

## Editing and rebuilding

```bash
cd my-react-app
npm install            # first time only
npm run dev            # live preview at http://localhost:5173
npm run build:single   # regenerates ../aneesha-bdo-single-file.html
```

After changing anything, run `npm run build:single` so the single-file version
stays up to date, then commit both.

## Hosting

The site is deployed on Vercel. `vercel.json` tells Vercel to install and build
inside `my-react-app/` and serve `my-react-app/dist`. Every push to `main`
redeploys the site.

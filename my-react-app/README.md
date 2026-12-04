# Aneesha Anilkumar · Business Development Manager, e-Mithram

A one-page website for people thinking about opening an e-Mithram franchise.
Styled after emitram.com (teal, lime, Poppins and Anek Malayalam).
Built with React + Vite.

## Editing the text

All the words on the site live in **`src/content.js`**. Change them there, save,
and the page updates.

The site is a short landing page: hero with photo, services, key numbers, how it
works, brochure download and a WhatsApp enquiry form. The longer version (about,
training, awards, stories, FAQ, experience) is in the git history at commit
`d2fdb5b`.

- **Photo:** `public/aneesha.jpg`. Replace that file to change the photo.
- **e-Mithram details** (centres, services, office address, testimonials) were
  taken from emitram.com. Check them now and then.

## Running it

```bash
npm install      # first time only
npm run dev      # live preview at http://localhost:5173
npm run build    # production files go to dist/
npm run build:single   # one self-contained file: ../aneesha-bdo-single-file.html
```

Upload the contents of `dist/` to any static host (Netlify, Vercel,
GitHub Pages, or your own server).

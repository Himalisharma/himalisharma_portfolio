# Himali Sharma — Portfolio (scrapbook edition)

React + Vite. No backend. Fonts are bundled, so it works offline.

## Run
```
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```
Deploy `dist/` anywhere (Netlify / Vercel / GitHub Pages). Hash routes, so no server config.

## Pages
Home (hero + about + journey + skills + projects) · The Real Himali (the personal page) · Journey · Projects · Certs · Resume · Contact

## Add your photos
Drop files into `public/photos/` (jpg, jpeg, png or webp):
- `himali.jpg` — ID-badge portrait on Home and the Contact avatar
- `himali-2.jpg` — "off the clock" photo (Home + The Real Himali)
- `gallery-1.jpg` … `gallery-9.jpg` — polaroids on the Moments wall (any shape; the frame adapts)

Without photos, soft placeholders show. Polaroids have no captions, so any photo works.

## Edit content
Everything is in `src/data.js` (search for ✏️ EDIT): email, links, skills, projects, your story.
Rename the personal page with `OTHER_TAB` at the top of that file.

## Resume
`/resume` shows one ATS-friendly page. Use the Download PDF button (Print → Save as PDF). It prints as a single A4 page.

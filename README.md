# Visition website

Multipage marketing site for Visition, built with React, Vite and React Router.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Deploy `dist/` to Vercel (the included `vercel.json` sends every route to the app). Any static host works if it rewrites unknown paths to `index.html`.

## Where things live

| What | File |
| --- | --- |
| Contact email, WhatsApp, booking link, form endpoint | `src/config.js` |
| Your own images | `public/images/` + `src/data/images.js` |
| Solutions (6 department pages) | `src/data/solutions.js` |
| AI agents (directory + profiles) | `src/data/agents.js` |
| Integrations and their status | `src/data/integrations.js` |
| Industries, resources | `src/data/industries.js`, `src/data/resources.js` |
| Colors, type, spacing | `src/styles/base.css` (`:root` tokens) |

### Adding your images

Every empty frame on the site is an image slot with a name, for example `about-team`.
Put a file in `public/images/`, then set its path in `src/data/images.js`:

```js
"about-team": "/images/team.jpg",
```

### Before launch

- Set `formEndpoint` in `src/config.js` (Formspree, Getform, or your own API). Empty = the form opens the visitor's email app.
- Replace `example.com` in `index.html` with your domain.
- Check every integration status in `src/data/integrations.js`.
- Case studies: only publish verified client results.

## Later: the AI Workspace

The app already uses React Router, so the client workspace can live under `/app/*` in this project (or as a separate app sharing `src/styles` and `src/components`).

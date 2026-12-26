# Nepali Unicode

A free, client-side Romanized Nepali to Unicode typing website built with React, Vite, TypeScript, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

## Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Pages, choose **Create a project** > **Connect to Git**.
3. Select this repository.
4. Use:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node.js version: `20` or newer
5. Deploy. Cloudflare provides a free HTTPS Pages subdomain.

All text conversion, personal dictionary storage, and preferences happen locally in the browser. No text is sent to a server.

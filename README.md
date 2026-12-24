# davidmessmore.github.io

My portfolio site. Vite, React and Tailwind, published by GitHub Actions on every push to `main`.

```bash
npm install
npm run dev
```

- **Texts (EN and PT):** `src/content.ts`
- **Links, site address and form key:** `src/config.ts`

## Custom domain

1. Change `SITE_URL` in `src/config.ts`.
2. Create `public/CNAME` with the domain on a single line.
3. Set the domain in the repository's *Settings → Pages* and point the DNS to GitHub Pages.

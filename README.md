# Utrecht Audio Tours

Static site for utrechtaudiotours.com, built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
npm run check    # type check
```

- Tour data: `src/data/tours.ts` (drives the home comparison table and every `/tours/<slug>/` page).
- Layout, head/meta and navigation: `src/layouts/BaseLayout.astro`.

## Custom domain

1. Add `public/CNAME` containing `utrechtaudiotours.com`.
2. Remove the `BASE_PATH` env from `.github/workflows/deploy.yml`.
3. Point DNS at GitHub Pages and set the domain under Settings → Pages.

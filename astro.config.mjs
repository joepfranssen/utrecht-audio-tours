import { defineConfig } from 'astro/config';

// BASE_PATH is only set while the site runs on <user>.github.io/<repo>; drop it once the custom domain is live.
export default defineConfig({
  site: 'https://utrechtaudiotours.com',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
});

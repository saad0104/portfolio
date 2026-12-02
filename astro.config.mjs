import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Canonical/OG URLs are only emitted when this is set. Deploying on Vercel
  // or Netlify? Set SITE_URL=https://your-domain at build time, or replace
  // this line with your final URL. If you also set `base`, keep SITE_URL as
  // the origin (no path) so URLs don't double up.
  site: process.env.SITE_URL || undefined,

  // If you host on GitHub Pages at https://<user>.github.io/<repo>/,
  // uncomment the line below and set it to '/<repo>/' (keep both slashes).
  // base: '/portfolio',
});

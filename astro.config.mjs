import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // The production domain. Override with SITE_URL when deploying elsewhere.
  // Keeping a default means canonical, Open Graph and sitemap URLs are always
  // emitted, even for a local build.
  site: process.env.SITE_URL || 'https://saadalmahmud.me',

  // If you host on GitHub Pages at https://<user>.github.io/<repo>/,
  // uncomment the line below and set it to '/<repo>/' (keep both slashes).
  // base: '/portfolio',
});

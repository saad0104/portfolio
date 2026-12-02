/**
 * Prefixes a path with Astro's configured `base` (set in astro.config.mjs).
 * This makes links to files in `public/` and internal links work whether the
 * site is served from a domain root ("/") or a sub-path ("/portfolio/").
 *
 * You don't need to call this yourself — components use it automatically.
 */
const base = import.meta.env.BASE_URL;

export function withBase(path: string): string {
  if (!path) return path;
  // Leave absolute URLs and in-page anchors alone.
  if (/^(https?:)?\/\//.test(path) || /^(mailto:|tel:|#)/.test(path)) return path;

  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${trimmedBase}${cleanPath}`;
}

import type { Article } from "./types";

/**
 * ✏️  EDIT ME — Medium sync settings.
 *
 * TO TURN ON AUTO-SYNC
 * --------------------
 * Set `username` to your Medium handle (the bit after the @ in
 * https://medium.com/@yourname). That's it — the build will pull your latest
 * posts from https://medium.com/feed/@yourname.
 *
 * If you publish under a custom domain or publication, set `feedUrl` instead.
 *
 * The site fetches the feed at BUILD time (not in the visitor's browser) and
 * falls back to `fallbackArticles` below if the feed can't be reached — so a
 * flaky network or an offline build never breaks your site.
 */
export const articlesConfig = {
  username: "saad0104",

  /** Optional full feed URL; overrides `username` when set. */
  feedUrl: "",

  /** Maximum number of posts to show. */
  limit: 6,

  /** Hide posts whose title contains any of these (case-insensitive). */
  exclude: [] as string[],
};

/**
 * Safety net: shown whenever the feed is unavailable — an offline build, a
 * Medium outage, or a rate limit — so the Writing section never disappears.
 *
 * Keep one or two of your real posts here. This array must always be exported,
 * even if it is empty (`[]`), because `src/lib/medium.ts` imports it.
 */
export const fallbackArticles: Article[] = [
  {
    title: "Flexbox or Grid?",
    url: "https://medium.com/@saad0104/flexbox-or-grid-8c7e2a874f17",
    date: "2026-04-11",
    summary:
      "A beginner-friendly explanation of how they work and when you should use them — starting from the one question I had when I began learning CSS layouts.",
    readingTime: "4 min read",
    tags: ["technology", "grid", "web-development"],
  },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy and fill in:
  //
  // {
  //   title: '',
  //   url: '',
  //   date: '2025-01-01',
  //   summary: '',
  //   readingTime: '5 min read',
  //   tags: [''],
  // },
  // ─────────────────────────────────────────────────────────────
];

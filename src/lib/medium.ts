import { XMLParser } from 'fast-xml-parser';
import type { Article } from '../data/types';
import { articlesConfig, fallbackArticles } from '../data/articles';

const FEED_TIMEOUT_MS = 10_000;
const WORDS_PER_MINUTE = 200;

/** The RSS feed URL, or '' when syncing is disabled. */
function resolveFeedUrl(): string {
  if (articlesConfig.feedUrl) return articlesConfig.feedUrl;
  const handle = articlesConfig.username.replace(/^@/, '').trim();
  return handle ? `https://medium.com/feed/@${handle}` : '';
}

/** Public profile URL, or '' when syncing is disabled. */
export function mediumProfileUrl(): string {
  const handle = articlesConfig.username.replace(/^@/, '').trim();
  return handle ? `https://medium.com/@${handle}` : '';
}

/** Always returns something renderable: the feed when possible, otherwise the fallback list. */
export async function getArticles(): Promise<{ articles: Article[]; fromFeed: boolean }> {
  const feedUrl = resolveFeedUrl();
  if (!feedUrl) {
    return { articles: applyFilters(fallbackArticles), fromFeed: false };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);

  try {
    const response = await fetch(feedUrl, {
      signal: controller.signal,
      headers: { 'user-agent': 'astro-portfolio-rss' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const parsed = parseFeed(await response.text());
    const articles = applyFilters(parsed);

    if (articles.length === 0) throw new Error('feed contained no usable items');
    return { articles, fromFeed: true };
  } catch (error) {
    console.warn(
      `[medium] Could not load ${feedUrl} (${(error as Error).message}). ` +
        'Showing the fallback article list instead.'
    );
    return { articles: applyFilters(fallbackArticles), fromFeed: false };
  } finally {
    clearTimeout(timer);
  }
}

function applyFilters(articles: Article[]): Article[] {
  return articles
    .filter((article) => {
      const title = article.title.toLowerCase();
      return !articlesConfig.exclude.some((term) => title.includes(term.toLowerCase()));
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, articlesConfig.limit);
}

/* ------------------------------------------------------------------ *
 * RSS parsing helpers
 * ------------------------------------------------------------------ */

function parseFeed(xml: string): Article[] {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    trimValues: true,
  });

  const document = parser.parse(xml);
  const channel = document?.rss?.channel ?? document?.feed;
  if (!channel) return [];

  // RSS uses `item`, Atom uses `entry`.
  const items = toArray(channel.item ?? channel.entry);

  return items
    .map((item: any): Article | null => {
      const url = findLink(item);
      if (!url) return null;

      const content =
        readText(item['content:encoded']) || readText(item.description) || readText(item.summary);

      const tags = [...new Set(toArray(item.category).map(readText).filter(Boolean))].slice(0, 3);
      const published = readText(item.pubDate) || readText(item.published) || readText(item.updated);
      const date = published ? safeIsoDate(published) : '';

      return {
        title: stripHtml(readText(item.title)) || 'Untitled',
        url,
        date,
        summary: summarise(content) || undefined,
        readingTime: estimateReadingTime(content) || undefined,
        tags: tags.length > 0 ? tags : undefined,
      };
    })
    .filter((article): article is Article => article !== null);
}

function toArray<T>(value: T | T[] | undefined | null): T[] {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

/** Reads text out of a value that may be a string or a parsed object with #text. */
function readText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (value && typeof value === 'object' && '#text' in value) {
    return String((value as Record<string, unknown>)['#text'] ?? '');
  }
  return '';
}

/** Handles both `<link>url</link>` (RSS) and `<link href="url"/>` (Atom). */
function findLink(item: any): string {
  for (const candidate of toArray(item.link)) {
    if (typeof candidate === 'string' && candidate) return candidate;
    if (candidate && typeof candidate === 'object') {
      if (typeof candidate['@_href'] === 'string') return candidate['@_href'];
      if (typeof candidate['#text'] === 'string') return candidate['#text'];
    }
  }
  return readText(item.guid) || readText(item.id);
}

function safeIsoDate(value: string): string {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString();
}

function decodeEntities(input: string): string {
  const named: Record<string, string> = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
  };

  return input.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, code: string) => {
    if (named[code]) return named[code];
    if (code.startsWith('#')) {
      const isHex = code[1] === 'x' || code[1] === 'X';
      const value = parseInt(isHex ? code.slice(2) : code.slice(1), isHex ? 16 : 10);
      return Number.isFinite(value) ? String.fromCodePoint(value) : match;
    }
    return match;
  });
}

function stripHtml(html: string): string {
  return decodeEntities(
    html
      .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function summarise(html: string, maxLength = 180): string {
  const plain = stripHtml(html)
    .replace(/Continue reading on Medium.*$/i, '')
    .trim();

  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
}

function estimateReadingTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  if (words === 0) return '';
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}

/**
 * Portfolio data layer.
 *
 * Reads PUBLISHED items from the shared Supabase project at build time
 * (anon key — RLS restricts to status = 'published'). All fetchers fail
 * soft: if env vars are missing or the request errors, they return an
 * empty array so the Astro build keeps going and the /portfolio page
 * falls back to the "coming soon" empty state.
 *
 * Env vars (build-time only; do NOT expose to the client bundle):
 *   SUPABASE_URL            — e.g. https://xxx.supabase.co
 *   SUPABASE_ANON_KEY       — public anon key, restricted by RLS
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string | null;
  materials_techniques: string[] | null;
  approach: string | null;
  challenge: string | null;
  detail_1_label: string | null;
  detail_1_value: string | null;
  detail_2_label: string | null;
  detail_2_value: string | null;
  detail_3_label: string | null;
  detail_3_value: string | null;
  before_image_url: string | null;
  after_image_url: string | null;
  display_order: number | null;
  status: 'published' | 'draft' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface PortfolioItemWithSlug extends PortfolioItem {
  slug: string;
}

// Accept either prefix so the same lib reads from a typical Astro/Vite-style
// `.env` (VITE_*) or a server-only env-var setup (no prefix). Whichever
// convention is set at build/dev time wins.
const SUPABASE_URL =
  import.meta.env.SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY =
  import.meta.env.SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;
function getClient(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  if (!client) client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return client;
}

/**
 * Human-readable labels for the raw DB category enum. The database stores
 * snake_case values ('canvas_tent', 'other'); those must never reach a page
 * title, alt attribute, schema field, or visible label — they read as broken
 * in search results. Anything unmapped falls back to Title Case rather than
 * leaking the raw slug.
 */
const CATEGORY_LABELS: Record<string, string> = {
  canvas_tent: 'Canvas & Wall Tent',
  upholstery_seats: 'Seat Upholstery',
  pack_bag_repair: 'Bag Repair',
  custom_build: 'Custom Build',
  awning: 'Awning & Sun Shade',
  other: 'Repair Work',
};

export function categoryLabel(category: string | null | undefined): string {
  if (!category) return 'Repair Work';
  return (
    CATEGORY_LABELS[category] ??
    category.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

/**
 * Build a <title> of at most `max` characters that always ends in the brand,
 * so it never duplicates the page's H1. A title that doesn't fit falls back
 * to its lead clause (before a dash, colon or parenthesis), then to whole
 * words from the front. Words are never cut in half.
 */
export function buildMetaTitle(title: string, brand: string, max = 65): string {
  const suffix = ` | ${brand}`;
  const budget = max - suffix.length;
  const clean = title.replace(/\s+/g, ' ').trim();
  if (clean.length <= budget) return clean + suffix;
  const lead = clean.split(/\s+[—–-]\s+|:\s+|\s+\(/)[0].trim();
  if (lead.length >= 15 && lead.length <= budget) return lead + suffix;
  let out = '';
  for (const word of clean.split(' ')) {
    const next = out ? `${out} ${word}` : word;
    if (next.length > budget) break;
    out = next;
  }
  return out.replace(/[\s—–\-,:&(]+$/, '') + suffix;
}

/**
 * Build a meta description of `min`–`max` characters from whole sentences of
 * `text`. If the text can't supply that (a single very long sentence, or too
 * little copy), whole sentences from `fallback` fill in. Never ends mid-sentence.
 */
export function buildMetaDescription(text: string | null | undefined, fallback: string[], min = 70, max = 155): string {
  const sentences = (s: string) => s.replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g)?.map((x) => x.trim()) ?? [];
  let out = '';
  for (const s of sentences(text ?? '')) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) break;
    out = next;
  }
  // A long first sentence leaves nothing usable; let the caller try something else.
  if (!out) return '';
  for (const s of fallback) {
    if (out.length >= min) break;
    const next = out ? `${out} ${s}` : s;
    if (next.length <= max) out = next;
  }
  return out;
}

/** Slugify a title to a URL fragment. */
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['"]+/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/**
 * Build deterministic, collision-safe slugs for a list of items. When two
 * titles slugify to the same string, the second one onward gets a short
 * id-fragment suffix so URLs stay unique.
 */
export function withSlugs(items: PortfolioItem[]): PortfolioItemWithSlug[] {
  const counts = new Map<string, number>();
  return items.map((item) => {
    const base = slugify(item.title) || 'item';
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    const slug = seen === 0 ? base : `${base}-${item.id.replace(/-/g, '').slice(0, 8)}`;
    return { ...item, slug };
  });
}

/**
 * Fetch published portfolio items ordered for the archive page.
 * Returns [] on any failure (missing env vars, network error, RLS rejection).
 */
export async function fetchPublishedPortfolio(): Promise<PortfolioItem[]> {
  const supabase = getClient();
  if (!supabase) {
    console.warn(
      '[portfolio] SUPABASE_URL / SUPABASE_ANON_KEY not set — skipping portfolio fetch.'
    );
    return [];
  }
  try {
    const { data, error } = await supabase
      .from('stitchworks_portfolio_items')
      .select('*')
      .eq('status', 'published')
      .order('display_order', { ascending: true, nullsFirst: false })
      .order('created_at', { ascending: false });
    if (error) {
      console.warn('[portfolio] Supabase error:', error.message);
      return [];
    }
    return (data ?? []) as PortfolioItem[];
  } catch (e) {
    console.warn('[portfolio] Unexpected fetch error:', (e as Error).message);
    return [];
  }
}

/** Convenience: the N most recently published items (created_at desc). */
export async function fetchRecentPortfolio(limit = 3): Promise<PortfolioItem[]> {
  const supabase = getClient();
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('stitchworks_portfolio_items')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) {
      console.warn('[portfolio] Recent fetch error:', error.message);
      return [];
    }
    return (data ?? []) as PortfolioItem[];
  } catch (e) {
    console.warn('[portfolio] Unexpected recent fetch error:', (e as Error).message);
    return [];
  }
}

/**
 * The town a job came from, read from whichever detail row is labeled
 * "Location" ("Delta", "Paonia, CO" → "Delta", "Paonia"). Null when the job
 * has no location recorded.
 */
export function portfolioTown(item: PortfolioItem): string | null {
  const rows: [string | null, string | null][] = [
    [item.detail_1_label, item.detail_1_value],
    [item.detail_2_label, item.detail_2_value],
    [item.detail_3_label, item.detail_3_value],
  ];
  const value = rows.find(([label]) => label?.trim().toLowerCase() === 'location')?.[1];
  return value ? value.split(',')[0].trim() : null;
}

/** Pick the best thumbnail image (after > before). */
export function pickThumbnail(item: PortfolioItem): string | null {
  return item.after_image_url || item.before_image_url || null;
}

/**
 * Pure helper: given the full slugged list and a current item, return up to
 * `limit` "related" items for cross-linking. Same-category items come first
 * (preserving list order), then the most-recent others fill any remaining
 * slots so every entry always gets a related mesh even in a single-item
 * category. The current item is always excluded.
 */
export function getRelatedItems(
  all: PortfolioItemWithSlug[],
  current: PortfolioItemWithSlug,
  limit = 3
): PortfolioItemWithSlug[] {
  const others = all.filter((i) => i.slug !== current.slug);
  const sameCategory = others.filter((i) => i.category === current.category);
  const rest = others.filter((i) => i.category !== current.category);
  const seen = new Set<string>();
  const out: PortfolioItemWithSlug[] = [];
  for (const i of [...sameCategory, ...rest]) {
    if (seen.has(i.slug)) continue;
    seen.add(i.slug);
    out.push(i);
    if (out.length >= limit) break;
  }
  return out;
}

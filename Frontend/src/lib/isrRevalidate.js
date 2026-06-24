/**
 * Time-based ISR for Strapi CMS pages (no webhook required).
 * Same interval drives route regeneration + Strapi fetch cache.
 *
 * Fallback: 60 seconds. `REVALIDATE_SECONDS` is clamped to 60 (no 24h cache).
 */

const DEFAULT_ISR_SECONDS = 60;
const MIN_ISR_SECONDS = 60;
const MAX_ISR_SECONDS = 60;

/**
 * @returns {number}
 */
export function resolveIsrRevalidateSeconds() {
  const raw = process.env.REVALIDATE_SECONDS?.trim();
  if (!raw) return DEFAULT_ISR_SECONDS;

  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return DEFAULT_ISR_SECONDS;

  return Math.min(Math.max(parsed, MIN_ISR_SECONDS), MAX_ISR_SECONDS);
}

/** Route + Strapi fetch TTL (seconds). */
export const ISR_REVALIDATE_SECONDS = resolveIsrRevalidateSeconds();

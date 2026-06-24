/**
 * Flatten Strapi component / media envelopes: `attributes`, nested `data`, or single-element arrays.
 * Strapi v5 REST often returns `{ id, documentId, attributes: { metaTitle, ... } }` for components.
 * @param {unknown} raw
 * @returns {Record<string, unknown> | null}
 */
export function flattenStrapiComponent(raw) {
  if (raw == null) return null;
  if (Array.isArray(raw)) {
    if (raw.length === 0) return null;
    return flattenStrapiComponent(raw[0]);
  }
  if (typeof raw !== "object") return null;

  let o = { .../** @type {Record<string, unknown>} */ (raw) };
  const attrs = o.attributes;
  if (attrs !== undefined && attrs !== null && typeof attrs === "object" && !Array.isArray(attrs)) {
    o = { ...o, .../** @type {Record<string, unknown>} */ (attrs) };
  }
  if (o.data !== undefined && o.data !== null) {
    const nested = flattenStrapiComponent(o.data);
    if (nested) {
      o = { ...o, ...nested };
    }
  }
  return o;
}

/**
 * Normalize a repeatable component field: plain array, `{ data: [...] }`, or single row.
 *
 * @param {unknown} raw
 * @returns {unknown[]}
 */
export function unwrapRepeatableComponents(raw) {
  if (raw == null) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw !== "object") return [];

  const o = /** @type {Record<string, unknown>} */ (raw);
  if (Array.isArray(o.data)) return o.data;
  if (o.data != null && typeof o.data === "object") {
    return [o.data];
  }

  return [raw];
}

/**
 * Unwrap Strapi REST `data` for single types and collection items (v4 + v5 shapes).
 * @param {unknown} json - Full response `{ data: ... }`
 * @returns {Record<string, unknown> | null}
 */
export function unwrapStrapiDataDocument(json) {
  const d = json?.data;
  if (!d || typeof d !== "object") return null;
  if (Array.isArray(d)) {
    const first = d[0];
    return flattenStrapiListEntry(first);
  }
  return flattenStrapiListEntry(d);
}

/**
 * Flatten one Strapi collection row (v4 attributes envelope or v5 flat document).
 * @param {unknown} row
 * @returns {Record<string, unknown> | null}
 */
export function flattenStrapiListEntry(row) {
  if (!row || typeof row !== "object") return null;
  const r = /** @type {Record<string, unknown>} */ (row);
  if (r.attributes !== undefined && r.attributes !== null && typeof r.attributes === "object" && !Array.isArray(r.attributes)) {
    return { ...r, .../** @type {Record<string, unknown>} */ (r.attributes) };
  }
  return { ...r };
}

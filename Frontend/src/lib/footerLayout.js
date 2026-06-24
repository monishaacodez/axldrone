/** Wireframe: 12 menu sections → 5 visual columns (see seed-footer-menu-wireframe). */
export const FOOTER_WIREFRAME_SECTION_COUNTS = [4, 2, 4, 1, 1];
export const FOOTER_WIREFRAME_SECTION_TOTAL = FOOTER_WIREFRAME_SECTION_COUNTS.reduce(
  (sum, n) => sum + n,
  0,
);

export const FOOTER_DEFAULTS = {
  newsletterHeading: "Get the latest updates",
  newsletterPlaceholder: "Enter your email",
  newsletterButton: "Subscribe",
  copyrightText: "© 2026 axl drone. All rights reserved.",
  footerLogo: "/images/footer-logo.svg",
};

/**
 * @param {string} [url]
 * @param {string} [fallback]
 */
export function getFooterSafeHref(url, fallback = "#") {
  const href = typeof url === "string" ? url.trim() : "";
  return href || fallback;
}

/**
 * @param {boolean} [openInNewTab]
 */
export function footerLinkTargetProps(openInNewTab) {
  return openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/**
 * @param {unknown[]} items
 * @param {number[]} counts
 */
export function chunkFooterByCounts(items, counts) {
  const groups = [];
  let offset = 0;
  for (const size of counts) {
    groups.push(items.slice(offset, offset + size));
    offset += size;
  }
  if (offset < items.length) {
    groups.push(items.slice(offset));
  }
  return groups.filter((group) => group.length > 0);
}

/**
 * @param {unknown[]} columns
 */
export function groupFooterColumns(columns) {
  const list = (Array.isArray(columns) ? columns : []).filter(Boolean);
  if (!list.length) return [];

  const hasExplicitIndex = list.some((col) => col?.columnIndex != null);

  if (hasExplicitIndex) {
    const groups = new Map();
    for (const col of list) {
      const idx = col.columnIndex != null ? Number(col.columnIndex) : 1;
      const key = Math.min(5, Math.max(1, Math.floor(idx) || 1));
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(col);
    }

    const grouped = Array.from(groups.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, items]) => items);

    if (list.length >= FOOTER_WIREFRAME_SECTION_TOTAL && groups.size <= 1) {
      return chunkFooterByCounts(list, FOOTER_WIREFRAME_SECTION_COUNTS);
    }

    return grouped;
  }

  if (list.length === FOOTER_WIREFRAME_SECTION_TOTAL) {
    return chunkFooterByCounts(list, FOOTER_WIREFRAME_SECTION_COUNTS);
  }

  return list.map((item) => [item]);
}

/**
 * @param {unknown} rows
 */
export function footerHasLinkRows(rows) {
  return (Array.isArray(rows) ? rows : []).some((row) => {
    const label = typeof row?.label === "string" ? row.label.trim() : "";
    return Boolean(label);
  });
}

/**
 * @param {unknown} item
 */
export function isVisibleFooterItem(item) {
  if (!item || typeof item !== "object") return false;
  const heading = typeof item.heading === "string" ? item.heading.trim() : "";
  const links = Array.isArray(item.links) ? item.links : [];
  return Boolean(heading) || footerHasLinkRows(links);
}

/**
 * Within one footer column: consecutive heading-only entries (no submenu) share one
 * `.footer-item` wrapper; entries with links each get their own `.footer-item`.
 *
 * @param {unknown[]} items
 * @returns {Array<{ kind: "merged", items: unknown[] } | { kind: "single", item: unknown }>}
 */
export function groupFooterItemsInColumn(items) {
  const visible = (Array.isArray(items) ? items : []).filter(isVisibleFooterItem);
  /** @type {Array<{ kind: "merged", items: unknown[] } | { kind: "single", item: unknown }>} */
  const groups = [];
  /** @type {unknown[]} */
  let batch = [];

  const flush = () => {
    if (batch.length) {
      groups.push({ kind: "merged", items: [...batch] });
      batch = [];
    }
  };

  for (const item of visible) {
    const links = Array.isArray(item?.links) ? item.links : [];
    if (footerHasLinkRows(links)) {
      flush();
      groups.push({ kind: "single", item });
    } else {
      batch.push(item);
    }
  }
  flush();
  return groups;
}

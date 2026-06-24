/** @typedef {'simple_link' | 'dropdown' | 'mega_products' | 'mega_industries'} HeaderMenuType */

/**
 * @param {unknown} raw
 * @returns {HeaderMenuType}
 */
export function normalizeHeaderMenuType(raw) {
  const t = String(raw || "simple_link").toLowerCase();
  if (t === "mega" || t === "mega_products") return "mega_products";
  if (t === "mega_industries") return "mega_industries";
  if (t === "dropdown") return "dropdown";
  return "simple_link";
}

/**
 * @param {{ label?: string, menuKey?: string }} item
 */
export function headerMenuKey(item) {
  if (typeof item?.menuKey === "string" && item.menuKey.trim()) {
    return item.menuKey.trim().toLowerCase();
  }
  return (item?.label || "menu")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

/**
 * @param {Record<string, unknown>} item
 */
export function openInNewTabProps(flag) {
  return flag ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/**
 * Mobile submenu blocks for Products mega (matches static groups).
 * @param {Record<string, unknown>} item
 */
export function buildProductsMobileBlocks(item) {
  const panel = item?.megaPanel;
  if (!panel || typeof panel !== "object") return [];

  /** @type {Array<{ kind: string, heading?: string, links?: Array<{ label: string, href: string, openInNewTab?: boolean }> }>} */
  const blocks = [];

  const teasers = Array.isArray(panel.productTeasers) ? panel.productTeasers : [];
  if (teasers.length) {
    blocks.push({
      kind: "group",
      heading: "Drones",
      links: teasers
        .filter((t) => t?.title)
        .map((t) => ({
          label: String(t.title),
          href: t.link || "#",
          openInNewTab: false,
        })),
    });
  }

  const cols = [
    ...(Array.isArray(panel.linkColumnsLeft) ? panel.linkColumnsLeft : []),
    ...(Array.isArray(panel.linkColumnsRight) ? panel.linkColumnsRight : []),
  ];

  for (const col of cols) {
    const title = typeof col?.columnTitle === "string" ? col.columnTitle.trim() : "";
    const links = Array.isArray(col?.links) ? col.links : [];

    if (links.length) {
      blocks.push({
        kind: "group",
        heading: title || "",
        links: links
          .filter((l) => l?.label)
          .map((l) => ({
            label: String(l.label),
            href: l.url || "#",
            openInNewTab: Boolean(l.openInNewTab),
          })),
      });
    } else if (col?.isLink && title && col?.columnTitleUrl) {
      blocks.push({
        kind: "titleLink",
        heading: title,
        links: [
          {
            label: title,
            href: col.columnTitleUrl,
            openInNewTab: false,
          },
        ],
      });
    }
  }

  return blocks;
}

/**
 * @param {Record<string, unknown>} item
 */
export function buildIndustriesMobileLinks(item) {
  const panel = item?.megaPanelIndustries;
  if (!panel || typeof panel !== "object") return [];

  const columns = Array.isArray(panel.industryColumns) ? panel.industryColumns : [];
  return columns.flatMap((col) =>
    (Array.isArray(col?.links) ? col.links : [])
      .filter((l) => l?.label)
      .map((l) => ({
        label: String(l.label),
        href: l.url || "#",
        openInNewTab: Boolean(l.openInNewTab),
      })),
  );
}

/**
 * @param {Record<string, unknown>} item
 */
export function buildDropdownMobileLinks(item) {
  return (Array.isArray(item?.children) ? item.children : [])
    .filter((c) => c?.label)
    .map((c) => ({
      label: String(c.label),
      href: c.url || "#",
      openInNewTab: Boolean(c.openInNewTab),
    }));
}

/**
 * Flat link list for server-rendered SEO / no-JS navigation.
 * @param {unknown[]} menu
 * @returns {Array<{ label: string, href: string, openInNewTab?: boolean }>}
 */
export function flattenHeaderNavLinksForSeo(menu) {
  const out = [];
  const seen = new Set();

  const push = (label, href, openInNewTab = false) => {
    const text = typeof label === "string" ? label.trim() : "";
    const url = typeof href === "string" ? href.trim() : "";
    if (!text || !url || url === "#") return;
    const key = `${text}|${url}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ label: text, href: url, openInNewTab: Boolean(openInNewTab) });
  };

  for (const item of Array.isArray(menu) ? menu : []) {
    if (!item || typeof item !== "object") continue;
    const type = normalizeHeaderMenuType(item.menuType);
    const topLabel = typeof item.label === "string" ? item.label : "";
    const topHref = item.url || "#";

    if (type === "mega_products") {
      push(topLabel, topHref, item.openInNewTab);
      for (const block of buildProductsMobileBlocks(item)) {
        for (const link of block.links || []) {
          push(link.label, link.href, link.openInNewTab);
        }
      }
      continue;
    }

    if (type === "mega_industries") {
      push(topLabel, topHref, item.openInNewTab);
      for (const link of buildIndustriesMobileLinks(item)) {
        push(link.label, link.href, link.openInNewTab);
      }
      continue;
    }

    if (type === "dropdown") {
      push(topLabel, topHref, item.openInNewTab);
      for (const link of buildDropdownMobileLinks(item)) {
        push(link.label, link.href, link.openInNewTab);
      }
      continue;
    }

    push(topLabel, topHref, item.openInNewTab);
  }

  return out;
}

/**
 * Parse manual SEO markup from Strapi `extraSeoHead` textarea.
 * Supports JSON-LD scripts, meta, and link tags for Next.js metadata + Script output.
 */

/**
 * @param {string} raw
 */
export function parseExtraSeoHead(raw) {
  const html = typeof raw === "string" ? raw.trim() : "";
  if (!html) {
    return { jsonLdScripts: [], metaOther: {}, linkRel: [] };
  }

  /** @type {string[]} */
  const jsonLdScripts = [];
  /** @type {Record<string, string>} */
  const metaOther = {};
  /** @type {{ rel: string, href: string, hreflang?: string }[]} */
  const linkRel = [];

  const scriptRe =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match = scriptRe.exec(html);
  while (match) {
    const body = match[1]?.trim();
    if (body) jsonLdScripts.push(body);
    match = scriptRe.exec(html);
  }

  const metaRe =
    /<meta\s+[^>]*(?:name|property)=["']([^"']+)["'][^>]*content=["']([^"']*)["'][^>]*\/?>/gi;
  match = metaRe.exec(html);
  while (match) {
    const key = match[1]?.trim();
    const value = match[2]?.trim();
    if (key && value) metaOther[key] = value;
    match = metaRe.exec(html);
  }

  const metaReAlt =
    /<meta\s+[^>]*content=["']([^"']*)["'][^>]*(?:name|property)=["']([^"']+)["'][^>]*\/?>/gi;
  match = metaReAlt.exec(html);
  while (match) {
    const value = match[1]?.trim();
    const key = match[2]?.trim();
    if (key && value && !metaOther[key]) metaOther[key] = value;
    match = metaReAlt.exec(html);
  }

  const linkRe =
    /<link\s+[^>]*rel=["']([^"']+)["'][^>]*href=["']([^"']*)["'][^>]*\/?>/gi;
  match = linkRe.exec(html);
  while (match) {
    const rel = match[1]?.trim();
    const href = match[2]?.trim();
    if (rel && href) {
      linkRel.push({ rel, href });
    }
    match = linkRe.exec(html);
  }

  const bareJsonLd = html.replace(scriptRe, "").trim();
  if (
    bareJsonLd.startsWith("{") &&
    bareJsonLd.endsWith("}") &&
    !bareJsonLd.includes("<")
  ) {
    jsonLdScripts.push(bareJsonLd);
  }

  return { jsonLdScripts, metaOther, linkRel };
}

/**
 * @param {import('next').Metadata} metadata
 * @param {string} [extraSeoHead]
 * @returns {import('next').Metadata}
 */
export function mergeExtraSeoHeadIntoMetadata(metadata, extraSeoHead) {
  const parsed = parseExtraSeoHead(extraSeoHead);
  if (!parsed.metaOther || !Object.keys(parsed.metaOther).length) {
    return metadata;
  }

  return {
    ...metadata,
    other: {
      ...(metadata.other && typeof metadata.other === "object"
        ? metadata.other
        : {}),
      ...parsed.metaOther,
    },
  };
}

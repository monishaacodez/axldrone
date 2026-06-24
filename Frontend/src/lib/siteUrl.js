/**
 * Public site origin for canonicals and metadataBase (no trailing slash).
 * Set in `.env`: NEXT_PUBLIC_SITE_URL=https://www.example.com
 */
export function getSiteBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  if (!raw) return "";
  return raw.replace(/\/$/, "");
}

/**
 * @returns {URL | null}
 */
export function getSiteMetadataBase() {
  const base = getSiteBaseUrl();
  if (!base) return null;
  try {
    const withProto =
      base.startsWith("http://") || base.startsWith("https://") ? base : `https://${base}`;
    return new URL(withProto.endsWith("/") ? withProto.slice(0, -1) : withProto);
  } catch {
    return null;
  }
}

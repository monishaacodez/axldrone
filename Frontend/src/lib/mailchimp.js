/**
 * Decode common HTML entities from pasted Mailchimp embed markup.
 *
 * @param {string} value
 * @returns {string}
 */
function decodeHtmlEntities(value) {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

/**
 * Pull a Mailchimp form `action` URL from a plain URL or pasted embed HTML.
 *
 * @param {unknown} raw
 * @returns {string}
 */
export function extractMailchimpSubscribeUrl(raw) {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) return "";

  const actionMatch = trimmed.match(/action\s*=\s*["']([^"']+)["']/i);
  const candidate = actionMatch?.[1] ? actionMatch[1].trim() : trimmed;

  return decodeHtmlEntities(candidate);
}

/**
 * Normalize a Mailchimp subscribe URL for parsing and form POST.
 *
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeMailchimpSubscribeUrlInput(raw) {
  const extracted = extractMailchimpSubscribeUrl(raw);
  if (!extracted) return "";
  if (extracted.startsWith("//")) return `https:${extracted}`;
  return extracted;
}

/**
 * Parse a Mailchimp embedded-form `action` URL into POST config.
 * Example:
 * https://xxx.us3.list-manage.com/subscribe/post?u=USER&id=LIST_ID&f_id=...
 *
 * @param {unknown} actionUrl
 * @returns {{ actionUrl: string, botFieldName: string } | null}
 */
export function parseMailchimpSubscribeUrl(actionUrl) {
  const normalized = normalizeMailchimpSubscribeUrlInput(actionUrl);
  if (!normalized) return null;

  try {
    const url = new URL(normalized);
    const u = url.searchParams.get("u");
    const id = url.searchParams.get("id");
    if (!u || !id) return null;
    if (!url.hostname.includes("list-manage.com")) return null;

    return {
      actionUrl: url.toString(),
      botFieldName: `b_${u}_${id}`,
    };
  } catch {
    return null;
  }
}

/**
 * CMS value first, then `NEXT_PUBLIC_MAILCHIMP_SUBSCRIBE_URL` for local/dev fallback.
 *
 * @param {unknown} strapiValue
 * @returns {string}
 */
export function resolveMailchimpSubscribeUrl(strapiValue) {
  const candidates = [
    typeof strapiValue === "string" ? strapiValue.trim() : "",
    typeof process.env.NEXT_PUBLIC_MAILCHIMP_SUBSCRIBE_URL === "string"
      ? process.env.NEXT_PUBLIC_MAILCHIMP_SUBSCRIBE_URL.trim()
      : "",
  ];

  for (const raw of candidates) {
    const normalized = normalizeMailchimpSubscribeUrlInput(raw);
    if (normalized && parseMailchimpSubscribeUrl(normalized)) {
      return normalized;
    }
  }

  return "";
}

/**
 * Env vars consulted for Strapi URL (first non-empty wins). Used in logs when origin is missing.
 */
export const STRAPI_URL_ENV_LIST = [
  "NEXT_PUBLIC_API_URL",
  "NEXT_PUBLIC_STRAPI_URL",
  "STRAPI_PUBLIC_URL",
  "STRAPI_URL",
  "STRAPI_API_URL",
  "API_URL",
];

/**
 * Strapi / REST base origin (no trailing slash). Used for `fetch` + absolute media URLs.
 *
 * Vercel: set **NEXT_PUBLIC_API_URL** (or NEXT_PUBLIC_STRAPI_URL) to your public Strapi URL
 * with scheme, e.g. `https://api.example.com`. Redeploy after changing env vars.
 *
 * Fallbacks (also read at build-time in `next.config.m`) help when only server-side vars are set:
 * STRAPI_PUBLIC_URL → STRAPI_URL → STRAPI_API_URL → API_URL
 */
export function resolveStrapiOriginFromEnv() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_STRAPI_URL?.trim() ||
    process.env.STRAPI_PUBLIC_URL?.trim() ||
    process.env.STRAPI_URL?.trim() ||
    process.env.STRAPI_API_URL?.trim() ||
    process.env.API_URL?.trim() ||
    "";
  if (!raw) return "";
  return String(raw).replace(/\/$/, "");
}

/** @deprecated use resolveStrapiOriginFromEnv; kept as alias */
export function getApiBaseUrl() {
  return resolveStrapiOriginFromEnv();
}

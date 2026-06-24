import { getApiBaseUrl } from "./apiUrl";

/**
 * API base URL (no trailing slash). Uses NEXT_PUBLIC_API_URL or NEXT_PUBLIC_STRAPI_URL.
 * Do not append ?populate=... here; Strapi routes may use server middleware for deep populate.
 */
export function getStrapiBaseUrl() {
  return getApiBaseUrl();
}

export function getStrapiHomeEndpoint() {
  const base = getStrapiBaseUrl();
  return base ? `${base}/api/home` : "";
}

export function  getStrapiGlobalEndpoint() {
  const base = getStrapiBaseUrl();
  return base ? `${base}/api/global` : "";
}

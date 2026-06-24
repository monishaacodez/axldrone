import { unstable_noStore as noStore } from "next/cache";

/**
 * Opt out of static/ISR caching for the current request when resolving
 * whether a CMS entry is published.
 */
export function markStrapiPublishedRead() {
  noStore();
}

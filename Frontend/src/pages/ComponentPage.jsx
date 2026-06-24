"use client";

/**
 * Legacy pages-router entry: same payload as the Strapi fallback snapshot.
 * Prefer the App Router route `app/component/[slug]/page.js` (CMS). Legacy `/component/` redirects to `/component/{slug}/`.
 */
import ComponentPageView from "@/components/component/ComponentPageView";
import { STATIC_COMPONENT_PAGE_VIEW } from "@/lib/componentPageStaticBackup";

export default function ComponentPage() {
  return <ComponentPageView view={STATIC_COMPONENT_PAGE_VIEW} />;
}

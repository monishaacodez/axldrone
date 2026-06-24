import { redirect } from "next/navigation";

const DEFAULT_SLUG =
  typeof process.env.NEXT_PUBLIC_COMPONENT_PAGE_SLUG === "string" &&
  process.env.NEXT_PUBLIC_COMPONENT_PAGE_SLUG.trim()
    ? process.env.NEXT_PUBLIC_COMPONENT_PAGE_SLUG.trim()
    : "component";

/**
 * Legacy `/component/` → `/component/[slug]/` (default slug from env or `component`).
 */
export default function ComponentIndexRedirect() {
  redirect(`/component/${DEFAULT_SLUG}/`);
}

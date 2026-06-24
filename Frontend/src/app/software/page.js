import { redirect } from "next/navigation";
import { SOFTWARE_PAGE_SLUG, softwarePagePath } from "@/lib/softwarePageSlug";

/** `/software` → default entry at `/software/{slug}` (e.g. `/software/software`). */
export default function SoftwareIndexPage() {
  redirect(softwarePagePath(SOFTWARE_PAGE_SLUG));
}

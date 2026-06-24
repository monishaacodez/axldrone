import { redirect } from "next/navigation";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getAllAboutSlugs, getDefaultAboutSlug } from "@/lib/getAboutBySlug";

/** `/about` → default About entry (e.g. `/about/overview`). */
export default async function AboutIndexPage() {
  const slug = await getDefaultAboutSlug();
  await requireCmsView(slug);
  redirect(`/about/${slug}/`);
}

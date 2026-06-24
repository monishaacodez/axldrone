import { redirect } from "next/navigation";
import { getSoftwareSlugs } from "@/lib/getSoftwareSlugs";
import { softwarePagePath } from "@/lib/softwarePageSlug";

export async function generateStaticParams() {
  const slugs = await getSoftwareSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Old path `/software/softwares/{slug}` → `/software/{slug}`. */
export default async function SoftwareSoftwaresLegacyRedirect({ params }) {
  const { slug } = await params;
  redirect(softwarePagePath(slug));
}

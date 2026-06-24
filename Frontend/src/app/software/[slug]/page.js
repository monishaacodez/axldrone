import { getSoftwareSlugs } from "@/lib/getSoftwareSlugs";
import SoftwareSlugRoutePage, {
  generateSoftwareSlugMetadata,
} from "@/lib/softwareSlugRoute";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getSoftwareSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** With `output: "export"`, rebuild after new Strapi Software entries. */
export const dynamicParams = true;

export const generateMetadata = generateSoftwareSlugMetadata;

export default SoftwareSlugRoutePage;

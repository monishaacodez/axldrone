import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { getAboutBySlug, getDefaultAboutSlug } from "./getAboutBySlug";

const OP = "getAboutData";

/** @deprecated Prefer `getAboutBySlug(slug)`. */
export const getAboutData = async () => {
	if (!resolveStrapiOriginFromEnv()) {
		logStrapiMissingOrigin(OP);
		return null;
	}
	const slug = await getDefaultAboutSlug();
	if (!slug) return null;
	return getAboutBySlug(slug);
};

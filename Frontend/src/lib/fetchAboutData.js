import { buildStrapiFetchInit, STRAPI_TAG_ABOUT } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import {
	logStrapiHttpFailure,
	logStrapiJsonParseFailure,
	logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchAboutData";

/**
 * Fetch the first published About entry (legacy helper).
 * Prefer `fetchAboutBySlug` for collection routes.
 *
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchAboutData() {
	const base = resolveStrapiOriginFromEnv();
	if (!base) return null;

	const url = `${base}/api/abouts?pLevel=10&pagination[pageSize]=1&status=published`;
	const fetchOpts = buildStrapiFetchInit([STRAPI_TAG_ABOUT]);

	try {
		const res = await fetch(url, fetchOpts);
		if (!res.ok) {
			await logStrapiHttpFailure(OP, url, res);
			return null;
		}

		let json;
		try {
			json = await res.json();
		} catch (parseErr) {
			logStrapiJsonParseFailure(OP, url, parseErr);
			return null;
		}

		return unwrapStrapiDataDocument(json);
	} catch (err) {
		logStrapiNetworkFailure(OP, url, err);
		return null;
	}
}

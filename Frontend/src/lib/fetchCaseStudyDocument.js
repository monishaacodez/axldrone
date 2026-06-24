import { buildStrapiDocumentFetchInit, STRAPI_TAG_CASE_STUDY } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiSingleTypeQuery } from "./strapiRestQuery";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
	logStrapiHttpFailure,
	logStrapiJsonParseFailure,
	logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchCaseStudyDocument";

/**
 * Fetch the Case study listing page document (published REST).
 *
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchCaseStudyDocument() {
	markStrapiPublishedRead();
	const base = resolveStrapiOriginFromEnv();
	if (!base) return null;

	const qs = buildStrapiSingleTypeQuery({ pLevel: 10 });
	const url = `${base}/api/case?${qs.toString()}`;

	try {
		const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_CASE_STUDY]));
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

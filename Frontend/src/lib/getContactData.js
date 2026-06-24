import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { fetchContactData } from "./fetchContactData";
import { normalizeContactData } from "./normalizeContactData";

const OP = "getContactData";

export async function getContactData() {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return normalizeContactData(null);
  }
  const data = await fetchContactData();
  if (!data) return normalizeContactData(null);
  return normalizeContactData(data);
}

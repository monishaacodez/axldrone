import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { fetchCareerData } from "./fetchCareerData";
import { normalizeCareerData } from "./normalizeCareerData";

const OP = "getCareerData";

export const getCareerData = async () => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return normalizeCareerData(null);
  }
  const data = await fetchCareerData();
  if (!data) return normalizeCareerData(null);
  return normalizeCareerData(data);
};

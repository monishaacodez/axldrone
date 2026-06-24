import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { fetchTeamData } from "./fetchTeamData";
import { normalizeTeamData } from "./normalizeTeamData";

const OP = "getTeamData";

export const getTeamData = async () => {
	if (!resolveStrapiOriginFromEnv()) {
		logStrapiMissingOrigin(OP);
		return null;
	}
	const data = await fetchTeamData();
	if (!data) return null;
	return normalizeTeamData(data);
};

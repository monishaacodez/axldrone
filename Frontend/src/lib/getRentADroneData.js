import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { fetchRentADroneData } from "./fetchRentADroneData";
import { normalizeRentADroneData } from "./normalizeRentADroneData";

const OP = "getRentADroneData";

export async function getRentADroneData() {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  const data = await fetchRentADroneData();
  if (!data) return null;
  return normalizeRentADroneData(data);
}

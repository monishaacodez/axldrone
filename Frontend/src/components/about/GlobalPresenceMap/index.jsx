"use client";

import { useState } from "react";
import MapSectionHeading from "./MapSectionHeading";
import InteractiveWorldMap from "./InteractiveWorldMap";
import { DEFAULT_GLOBAL_PRESENCE_DATA } from "./defaultData";
import { DEFAULT_HUB_LOCATION_ID } from "./mapHubConfig";
import "./_global-presence-map.scss";

export default function GlobalPresenceMap({
  data = DEFAULT_GLOBAL_PRESENCE_DATA,
}) {
  const heading = data.heading ?? DEFAULT_GLOBAL_PRESENCE_DATA.heading;
  const locations = data.locations ?? DEFAULT_GLOBAL_PRESENCE_DATA.locations;
  const mapAlt = data.mapAlt ?? DEFAULT_GLOBAL_PRESENCE_DATA.mapAlt;

  const [activeHubId, setActiveHubId] = useState(DEFAULT_HUB_LOCATION_ID);
  const [popupLocationId, setPopupLocationId] = useState(null);

  const handleHubActivate = (locationId) => {
    if (locationId) {
      setActiveHubId(locationId);
    }
  };

  const handleLocationSelect = (locationId) => {
    if (!locationId) {
      setPopupLocationId(null);
      return;
    }
    setActiveHubId(locationId);
    setPopupLocationId((current) =>
      current === locationId ? null : locationId
    );
  };

  return (
    <section className="global-presence-map" aria-label="Global presence">
        <MapSectionHeading
          title={heading.title}
          description={heading.description}
        />
        <div className="container">
        <InteractiveWorldMap
          mapAlt={mapAlt}
          locations={locations}
          activeHubId={activeHubId}
          activeLocationId={popupLocationId}
          onHubActivate={handleHubActivate}
          onLocationSelect={handleLocationSelect}
        />
      </div>
    </section>
  );
}
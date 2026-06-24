/** SVG interactive hubs: country path id ↔ app location id */
export const HUB_REGIONS = [
  {
    countryCode: "in",
    locationId: "india",
    mask: "url(#mask0_5527_4524)",
    pulse: { cx: 538, cy: 318, r: 175 },
  },
  {
    countryCode: "us",
    locationId: "usa",
    mask: "url(#mask1_5527_4524)",
    pulse: { cx: 200, cy: 242, r: 190 },
  },
  {
  countryCode: "au",
  locationId: "australia",
  mask: "url(#mask2_5527_4524)",
  pulse: {
    cx: 625,
    cy: 379,
    r: 120,
  },
},
];

/** Country bg fill + 2 auto-expanding fill waves (previous pulse style) */
export const COUNTRY_PULSE_LAYERS = [
  {
    className: "country-bg-fill",
    fill: "url(#country-pulse-gradient)",
  },
  {
    className: "country-fill-pulse country-fill-pulse--1",
    fill: "url(#country-pulse-gradient)",
  },
  {
    className: "country-fill-pulse country-fill-pulse--2",
    fill: "url(#country-pulse-gradient)",
  },
];

export const COUNTRY_TO_LOCATION = Object.fromEntries(
  HUB_REGIONS.map((hub) => [hub.countryCode, hub.locationId])
);

export const LOCATION_TO_COUNTRY = Object.fromEntries(
  HUB_REGIONS.map((hub) => [hub.locationId, hub.countryCode])
);

export const DEFAULT_HUB_LOCATION_ID =
  HUB_REGIONS.find((hub) => hub.countryCode === "in")?.locationId ?? "india";
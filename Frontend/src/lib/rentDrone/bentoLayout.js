/**
 * Fixed bento grid layout — editors pick `layoutSlot` in Strapi only.
 * Do not expose grid-area CSS in the CMS.
 */
export const BENTO_SLOT_ORDER = [
  "slot_1",
  "slot_2",
  "slot_3",
  "slot_4",
  "slot_5",
  "slot_cta",
  "slot_6",
  "slot_7",
  "slot_8",
];

/** @type {Record<string, { gridArea: string, size: string, type: 'image' | 'cta' }>} */
export const BENTO_LAYOUT_BY_SLOT = {
  slot_1: { gridArea: "1 / 1 / 2 / 2", size: "small", type: "image" },
  slot_2: { gridArea: "1 / 2 / 3 / 3", size: "tall", type: "image" },
  slot_3: { gridArea: "1 / 3 / 2 / 4", size: "small", type: "image" },
  slot_4: { gridArea: "1 / 4 / 2 / 5", size: "small", type: "image" },
  slot_5: { gridArea: "2 / 1 / 3 / 2", size: "small", type: "image" },
  slot_cta: { gridArea: "2 / 3 / 3 / 5", size: "cta", type: "cta" },
  slot_6: { gridArea: "3 / 1 / 4 / 2", size: "small", type: "image" },
  slot_7: { gridArea: "3 / 2 / 4 / 3", size: "medium", type: "image" },
  slot_8: { gridArea: "3 / 3 / 4 / 5", size: "wide", type: "image" },
};

/** Intro hero CTA — style is not editable in Strapi. */
export const RENT_DRONE_INTRO_ACTION_STYLE = {
  type: "border-btn",
  variant: "orange-border",
};

/**
 * Bottom banner buttons by position (max 2).
 * @type {{ type: string, variant: string }[]}
 */
export const RENT_DRONE_BOTTOM_BANNER_ACTION_STYLES = [
  { type: "border-btn", variant: "white-border" },
  { type: "filled-btn", variant: "white-filled-arrow" },
];

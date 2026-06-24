/**
 * Our Drones grid layout is fixed by list order (not editable in Strapi):
 * 1st, 4th, 7th… = large; 2nd–3rd, 5th–6th… = small (up to two small per row).
 */

/** @param {number} index */
export function getOurDroneCardVariant(index) {
  return index % 3 === 0 ? "large" : "small";
}

/**
 * @param {Array<Record<string, unknown>>} drones
 * @returns {Array<{ key: string, className: string, cards: Array<Record<string, unknown> & { variant: string }> }>}
 */
export function groupOurDroneCards(drones) {
  if (!Array.isArray(drones) || !drones.length) return [];

  const rows = [];
  let i = 0;

  while (i < drones.length) {
    if (i % 3 === 0) {
      rows.push({
        key: `our-drones-row-${i}`,
        className: "grid-item full",
        cards: [{ ...drones[i], variant: "large" }],
      });
      i += 1;
      continue;
    }

    const start = i;
    const cards = [];
    while (i < drones.length && i % 3 !== 0 && cards.length < 2) {
      cards.push({ ...drones[i], variant: "small" });
      i += 1;
    }

    rows.push({
      key: `our-drones-row-${start}-small`,
      className:
        cards.length === 2 ? "grid-item grid-item--pair" : "grid-item grid-item--single",
      cards,
    });
  }

  return rows;
}

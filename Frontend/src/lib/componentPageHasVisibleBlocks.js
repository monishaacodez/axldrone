/**
 * True when at least one component-page section should render (post-normalize shape).
 * @param {Record<string, unknown> | null | undefined} view
 */
export function componentPageHasVisibleBlocks(view) {
  if (!view || typeof view !== "object") return false;
  if (view.hero) return true;
  if (view.pageIntro) return true;
  if (Array.isArray(view.iconFeatures) && view.iconFeatures.length > 0) return true;
  if (view.splitReveal) return true;
  if (view.showcase) return true;
  if (view.useCases) return true;
  if (view.specifications) return true;
  if (view.brochureCta) return true;
  if (view.ctaBanner) return true;
  if (view.logoSlider?.logos?.length) return true;
  if (Array.isArray(view.blocks) && view.blocks.length > 0) return true;
  return false;
}

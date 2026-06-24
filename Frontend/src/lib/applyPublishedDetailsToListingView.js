import {
  buildCategoriesFromListingPosts,
  detailDocToListingPost,
} from "./detailDocToListingPost";

export const LISTING_GRID_BLOCK_TYPE = "case-study.listing-grid";

function pickListingGridTitle(view, fallback) {
  if (!view || typeof view !== "object") return fallback;
  const fromView =
    (typeof view.listingGridTitle === "string" && view.listingGridTitle.trim()) ||
    (typeof view.listing?.sectionTitle === "string" &&
      view.listing.sectionTitle.trim()) ||
    "";
  return fromView || fallback;
}

function injectListingGridBlock(blocks, listingBlockData) {
  const withoutGrid = (Array.isArray(blocks) ? blocks : []).filter(
    (block) => block?.type !== LISTING_GRID_BLOCK_TYPE,
  );

  let insertAt = withoutGrid.length;
  for (let i = withoutGrid.length - 1; i >= 0; i -= 1) {
    if (withoutGrid[i]?.type === "case-study.latest-posts") {
      insertAt = i + 1;
      break;
    }
  }

  const gridBlock = { type: LISTING_GRID_BLOCK_TYPE, data: listingBlockData };
  return [
    ...withoutGrid.slice(0, insertAt),
    gridBlock,
    ...withoutGrid.slice(insertAt),
  ];
}

/**
 * Build listing grid from published detail collection entries.
 *
 * @param {Record<string, unknown> | null} view
 * @param {Record<string, unknown>[]} detailDocs
 * @param {{
 *   sectionTitleDefault: string,
 *   detailBasePath: string,
 *   defaultButtonText: string,
 *   gridImageKeys?: string[],
 * }} config
 */
export function applyPublishedDetailsToListingView(view, detailDocs = [], config) {
  if (!view || typeof view !== "object") return view;

  const docs = Array.isArray(detailDocs) ? detailDocs : [];
  const posts = docs
    .map((doc) => detailDocToListingPost(doc, config))
    .filter(Boolean);

  const categories = buildCategoriesFromListingPosts(posts);
  const sectionTitle = pickListingGridTitle(view, config.sectionTitleDefault);

  const listingBlockData = {
    listing: { sectionTitle, defaultCategory: "all" },
    posts,
    categories,
  };

  const blocks = injectListingGridBlock(view.blocks, listingBlockData);

  return {
    ...view,
    listingGridTitle: sectionTitle,
    listingGrid: {
      sectionTitle,
      posts,
      categories,
      listingBlockData,
    },
    listing: {
      sectionTitle,
      defaultCategory: "all",
    },
    posts,
    categories,
    blocks,
  };
}

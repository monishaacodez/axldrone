"use client";

import PartnerSection from "@/components/partners/PartnerSection";
import PdbSection from "@/components/pdb/PdbSection";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import { renderProductBlock } from "@/components/product/ProductBlockRenderer";
import {
  partnersTabHref,
  resolvePartnersTabFromPathname,
} from "@/lib/partners/partnersTabUrl";
import { filterPageBlocksForPdbTab } from "@/lib/pdb/pdbBlocks";

const PARTNERS_PDB_ARIA_LABEL = "Partners";
const PARTNERS_TAB_NAV_ID = "partners-tabs";
const PARTNERS_PANEL_SCROLL_OFFSET = "8rem";

/**
 * @param {{ type: string, data: unknown }} block
 * @param {number} index
 * @param {{ keyPrefix?: string, nestedPdb?: boolean, pdbVariantSlug?: string }} [options]
 */
export function renderPartnerBlock(block, index, options = {}) {
  const key = `${options.keyPrefix || "partner-block"}-${block.type}-${index}`;

  switch (block.type) {
    case "partner.partner-section":
      return block.data ? (
        <PartnerSection
          key={key}
          intro={block.data.intro}
          logos={block.data.logos}
        />
      ) : null;
    case "product.pdb-section":
      return block.data && !options.nestedPdb ? (
        <PdbSection
          key={key}
          {...block.data}
          initialVariantSlug={options.pdbVariantSlug || ""}
          BlockRenderer={PartnerBlockRendererClient}
          buildTabHref={partnersTabHref}
          resolveTabState={resolvePartnersTabFromPathname}
          ariaLabel={PARTNERS_PDB_ARIA_LABEL}
          tabNavId={PARTNERS_TAB_NAV_ID}
          panelScrollOffset={PARTNERS_PANEL_SCROLL_OFFSET}
          instantTabSwitch={false}
        />
      ) : null;
    case "product.pdb-single-section":
      return block.data && !options.nestedPdb ? (
        <section
          key={key}
          className="pdb-section pdb-section--single"
          aria-label={PARTNERS_PDB_ARIA_LABEL}
        >
          <div className="pdb-section__panel">
            <PartnerBlockRendererClient
              blocks={block.data.blocks}
              nestedPdb
              keyPrefix={`pdb-single-${index}`}
            />
          </div>
        </section>
      ) : null;
    case "shared.content-html":
      return (
        <ContentHtmlSection
          key={key}
          content={block.data}
          ariaLabel="Partners page content"
        />
      );
    default:
      return renderProductBlock(block, index, {
        theme: "product",
        keyPrefix: options.keyPrefix || "partner-block",
        nestedPdb: options.nestedPdb,
        pdbVariantSlug: options.pdbVariantSlug,
      });
  }
}

/**
 * @param {Array<{ type: string, data: unknown }>} blocks
 * @param {{ keyPrefix?: string, nestedPdb?: boolean, pdbVariantSlug?: string }} [options]
 */
export default function PartnerBlockRendererClient({
  blocks = [],
  keyPrefix,
  nestedPdb,
  pdbVariantSlug = "",
}) {
  const visibleBlocks = nestedPdb
    ? blocks
    : filterPageBlocksForPdbTab(blocks, pdbVariantSlug);

  if (!visibleBlocks.length) return null;
  return visibleBlocks.map((block, index) =>
    renderPartnerBlock(block, index, {
      keyPrefix,
      nestedPdb,
      pdbVariantSlug,
    }),
  );
}

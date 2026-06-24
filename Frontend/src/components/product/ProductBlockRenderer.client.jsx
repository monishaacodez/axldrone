"use client";

import MiniSubBanner from "@/components/component/MiniSubBanner";
import ProductIntro from "@/components/component/ProductIntro";
import IconFeatures from "@/components/modules/IconFeatures";
import SplitReveal from "@/components/home/SplitReveal";
import HighlightLine from "@/components/home/HighlightLine";
import ProductShowcaseBlock from "@/components/component/ProductShowcase/ProductShowcaseBlock";
import Multi360View from "@/components/component/Multi360View";
import BoxUseCases from "@/components/modules/BoxUseCases";
import SpecificationsBox from "@/components/component/SpecificationsBox";
import SpecificationsWithDownload from "@/components/component/SpecificationsWithDownload";
import CTABanner from "@/components/modules/CTABanner";
import CTAOneViewBrochure from "@/components/modules/CTAOneViewBrochure";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import ProductFeatureSplit from "@/components/product/ProductFeatureSplit";
import PdbSection from "@/components/pdb/PdbSection";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import { resolveIconFeatureBlockData, resolveMulti360BlockData, resolveShowcaseBlockData, resolveSplitRevealBlockData } from "@/lib/normalizeProduct";
import { filterPageBlocksForPdbTab } from "@/lib/pdb/pdbBlocks";

/**
 * @param {'dark' | 'light'} variant
 * @param {boolean} nestedPdb
 */
function showcaseExtraClass(variant, nestedPdb) {
  if (nestedPdb) return "no-product-showcase";
  return variant === "dark" ? "dark-product-showcase" : "";
}

/**
 * @param {'dark' | 'light'} variant
 */
function splitRevealClassName(variant) {
  return variant === "dark" ? "splitextcreative dark-split-reveal" : "splitextcreative";
}

/**
 * Legacy pages without CMS variant: product → dark, component → light.
 *
 * @param {{ variant?: 'dark' | 'light' }} split
 * @param {'product' | 'component'} theme
 */
function resolveSplitRevealVariant(split, theme) {
  if (split.variant === "dark" || split.variant === "light") return split.variant;
  return theme === "component" ? "light" : "dark";
}

/**
 * @param {{ type: string, data: unknown }} block
 * @param {number} index
 * @param {{ theme?: 'product' | 'component', keyPrefix?: string, nestedPdb?: boolean, pdbVariantSlug?: string }} [options]
 */
export function renderProductBlock(block, index, options = {}) {
  const theme = options.theme === "component" ? "component" : "product";
  const key = `${options.keyPrefix || "block"}-${block.type}-${index}`;

  switch (block.type) {
    case "product.mini-hero":
      return block.data ? (
        <MiniSubBanner
          key={key}
          {...block.data}
          extraClass="dark-banner"
        />
      ) : null;
    case "product.intro-section":
      return block.data ? (
        <ProductIntro key={key} {...block.data} />
      ) : null;
    case "product.icon-feature-item": {
      const iconBlock = resolveIconFeatureBlockData(block.data);
      if (!iconBlock) return null;
      return (
        <IconFeatures
          key={key}
          items={iconBlock.items}
          extraClass={
            iconBlock.variant === "dark" ? "dark-icon-features" : undefined
          }
        />
      );
    }
    case "product.split-reveal-block": {
      const split = resolveSplitRevealBlockData(block.data);
      if (!split) return null;
      return (
        <SplitReveal
          key={key}
          as={split.asTag}
          className={splitRevealClassName(
            resolveSplitRevealVariant(split, theme),
          )}
          showHeading={split.showHeading}
        >
          <HighlightLine text={split.headlineText} />
        </SplitReveal>
      );
    }
    case "product.showcase-section": {
      const showcaseBlock = resolveShowcaseBlockData(block.data);
      if (!showcaseBlock) return null;
      return (
        <ProductShowcaseBlock
          key={key}
          data={showcaseBlock.content}
          useStaticFrame={false}
          extraClass={showcaseExtraClass(
            showcaseBlock.variant,
            Boolean(options.nestedPdb),
          )}
        />
      );
    }
    case "product.multi-360-section": {
      const multi360 = resolveMulti360BlockData(block.data);
      if (!multi360) return null;
      return (
        <Multi360View
          key={key}
          extraClass={showcaseExtraClass(
            multi360.variant,
            Boolean(options.nestedPdb),
          )}
          parallax
          splitRevealClassName={
            theme === "product"
              ? "splitextcreative dark-split-reveal"
              : "splitextcreative"
          }
          tabs={multi360.tabs}
        />
      );
    }
    case "product.feature-split-row":
      return block.data && block.data.length > 0 ? (
        <ProductFeatureSplit key={key} rows={block.data} />
      ) : null;
    case "product.use-cases-section":
      return block.data ? (
        <BoxUseCases
          key={key}
          featured={block.data.featured}
          cases={block.data.cases}
          featuredEnd={block.data.featuredEnd}
          sectionIntroHeading={block.data.introHeading}
          sectionIntroDesc={block.data.introDesc}
        />
      ) : null;
    case "product.specifications-section":
      return block.data ? (
        <SpecificationsBox
          key={key}
          groups={block.data.groups}
          sectionIntroHeading={block.data.introHeading}
          sectionIntroDesc={block.data.introDesc}
        />
      ) : null;
    case "product.specifications-with-download-section":
      return block.data ? (
        <SpecificationsWithDownload
          key={key}
          specifications={
            block.data?.tabs != null ? block.data : block.data?.specifications
          }
        />
      ) : null;
    case "product.brochure-cta":
      return block.data ? (
        <CTAOneViewBrochure key={key} {...block.data} />
      ) : null;
    case "product.cta-banner-block":
    case "product.cta-banner":
      return block.data ? (
        <CTABanner
          key={key}
          titleLine1={block.data.titleLine1}
          titleLine2={block.data.titleLine2}
          description={block.data.description}
          action={block.data.button}
        />
      ) : null;
    case "product.logo-slider-section":
    case "product.logo-slider":
      return block.data?.logos?.length ? (
        <LogoSliderHeading
          key={key}
          showHeading={false}
          title=""
          desc=""
          align="center"
          logos={block.data.logos}
          className="industry-slider"
          sliderClassName=""
        />
      ) : null;
    case "product.pdb-section":
      return block.data && !options.nestedPdb ? (
        <PdbSection
          key={key}
          {...block.data}
          initialVariantSlug={options.pdbVariantSlug || ""}
          theme={theme}
        />
      ) : null;
    case "shared.content-html":
      return (
        <ContentHtmlSection key={key} content={block.data} ariaLabel="Page content" />
      );
    default:
      return null;
  }
}

/**
 * @param {Array<{ type: string, data: unknown }>} blocks
 * @param {{ theme?: 'product' | 'component', keyPrefix?: string, nestedPdb?: boolean, pdbVariantSlug?: string }} [options]
 */
export default function ProductBlockRenderer({
  blocks = [],
  theme = "product",
  keyPrefix,
  nestedPdb,
  pdbVariantSlug = "",
}) {
  const visibleBlocks = nestedPdb
    ? blocks
    : filterPageBlocksForPdbTab(blocks, pdbVariantSlug);

  if (!visibleBlocks.length) return null;
  return visibleBlocks.map((block, index) =>
    renderProductBlock(block, index, { theme, keyPrefix, nestedPdb, pdbVariantSlug }),
  );
}

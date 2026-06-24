"use client";

import ProductShowcase from "./index";
import View360Static from "@/components/component/360view/View360Static";
import HighlightLine from "@/components/home/HighlightLine";
import {
  hasShowcasePayload,
  pickShowcasePayload,
  resolveShowcaseForRender,
} from "./showcasePayload";

/**
 * Block wrapper for `product.showcase-section` and multi-360 tabs.
 * Renders through `ProductShowcase` with your existing styles (`dark-product-showcase`, etc.).
 *
 * @param {{
 *   data: import('./showcasePayload').ShowcasePayload | Record<string, unknown> | null;
 *   splitReveal?: import('react').ReactNode;
 *   splitRevealText?: string;
 *   afterSplit?: import('react').ReactNode;
 *   extraClass?: string;
 *   splitRevealClassName?: string;
 *   parallax?: boolean;
 *   title?: string;
 *   description?: string;
 *   useStaticFrame?: boolean;
 *   watermarkOutsideContainer?: boolean;
 *   watermarkYOffsetPercent?: number;
 * }} props
 */
export default function ProductShowcaseBlock({
  data,
  splitReveal = null,
  splitRevealText = "",
  afterSplit = null,
  extraClass = "dark-product-showcase",
  splitRevealClassName = "splitextcreative dark-split-reveal",
  parallax = false,
  title = "",
  description = "",
  useStaticFrame = true,
  watermarkOutsideContainer = false,
  watermarkYOffsetPercent = 0,
}) {
  const showcase = resolveShowcaseForRender(pickShowcasePayload(data));

  const resolvedSplit =
    splitReveal ||
    (typeof splitRevealText === "string" && splitRevealText.trim()
      ? <HighlightLine text={splitRevealText.trim()} />
      : null);

  const hasSplit = Boolean(resolvedSplit);
  const hasIntro =
    (typeof title === "string" && title.trim()) ||
    (typeof description === "string" && description.trim());
  const hasAfterSplit = Boolean(afterSplit);

  if (
    !hasShowcasePayload(showcase) &&
    !hasSplit &&
    !hasIntro &&
    !hasAfterSplit
  ) {
    return null;
  }

  const staticSrc = showcase?.staticImage?.trim() || "";
  const use360 = Boolean(showcase?.enable360 && showcase?.view360);
  const staticInFrame = useStaticFrame && !use360 && Boolean(staticSrc);

  return (
    <ProductShowcase
      extraClass={extraClass}
      parallax={parallax}
      splitReveal={resolvedSplit}
      splitRevealClassName={splitRevealClassName}
      afterSplit={afterSplit}
      watermarkText={showcase?.watermarkText || ""}
      enable360={use360}
      staticImage={staticInFrame ? "" : staticSrc}
      imageAlt={showcase?.imageAlt || ""}
      view360={use360 ? showcase?.view360 : undefined}
      title={title}
      description={description}
      mediaSlot={
        staticInFrame ? (
          <View360Static
            src={staticSrc}
            alt={showcase?.imageAlt || ""}
          />
        ) : null
      }
      watermarkOutsideContainer={watermarkOutsideContainer}
      watermarkYOffsetPercent={watermarkYOffsetPercent}
    />
  );
}

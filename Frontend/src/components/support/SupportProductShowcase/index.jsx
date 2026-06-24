"use client";

import ProductShowcase from "@/components/component/ProductShowcase";
import View360Static from "@/components/component/360view/View360Static";

export default function SupportProductShowcase({
  title = "",
  description = "",
  backgroundWord = "",
  imageAlt = "",
  image = "",
}) {
  const hasTitle = Boolean(title?.trim());
  const hasDescription = Boolean(description?.trim());
  const hasImage = Boolean(image?.trim());
  const hasWatermark = Boolean(backgroundWord?.trim());

  if (!hasTitle && !hasDescription && !hasImage && !hasWatermark) {
    return null;
  }

  const watermarkText = hasWatermark
    ? backgroundWord.trim()
    : hasTitle
      ? title.replace(/^axl\s+/i, "").trim()
      : "";

  return (
    <ProductShowcase
      extraClass="support-product-showcase "
      title={hasTitle ? title : ""}
      description={hasDescription ? description : ""}
      watermarkText={watermarkText}
      enable360={false}
      mediaSlot={
        hasImage ? (
          <View360Static
            src={image}
            alt={imageAlt?.trim() || title || ""}
          />
        ) : null
      }
    />
  );
}

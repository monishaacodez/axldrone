import { extractPageHeadFields } from "./pageHeadFields";
import { getApiBaseUrl } from "./apiUrl";
import { strapiRichTextToPlain } from "./richtext";
import { resolveMediaAlt } from "./normalizeGlobal";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { normalizeCtaBanner } from "./normalizeProduct";
import {
  mapSplitRevealSectionBlock,
  resolveIntroLineFromBlock,
} from "./highlightMarkers";

function asPlain(value) {
  if (value == null) return "";
  if (typeof value === "string") return value.trim();
  return strapiRichTextToPlain(value).trim();
}

function mediaUrl(media, base) {
  const url = media?.url || media?.data?.attributes?.url || media?.data?.url || "";
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const b = base.replace(/\/$/, "");
  return url.startsWith("/") ? `${b}${url}` : `${b}/${url}`;
}

function mergeMediaAlt(explicit, media) {
  const s = typeof explicit === "string" ? explicit.trim() : "";
  if (s) return s;
  return resolveMediaAlt(media) || "";
}

function mapStrapiButton(btn) {
  let raw = btn;
  if (raw && typeof raw === "object" && "data" in raw) {
    const d = raw.data;
    if (d == null) return null;
    if (Array.isArray(d)) {
      raw = d[0];
    } else if (typeof d === "object" && d.attributes && typeof d.attributes === "object") {
      raw = { ...d, ...d.attributes };
    } else {
      raw = d;
    }
  }
  if (!raw || typeof raw !== "object") return null;
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  const link = typeof raw.link === "string" ? raw.link.trim() : "";
  if (!text || !link) return null;
  return {
    type: typeof raw.type === "string" && raw.type.trim() ? raw.type.trim() : "link",
    text,
    link,
    openInNewTab: Boolean(raw.openInNewTab),
  };
}

function mapSoftwareAppIntro(block, baseUrl) {
  const introLine = resolveIntroLineFromBlock(block, asPlain);
  const logo = mediaUrl(block?.logo, baseUrl);
  const appStoreImage = mediaUrl(block?.appStoreBadge, baseUrl);
  const playStoreImage = mediaUrl(block?.playStoreBadge, baseUrl);
  const phoneImage = mediaUrl(block?.phoneImage, baseUrl);
  const videoThumbnail = mediaUrl(block?.videoThumbnail, baseUrl);
  const playIcon = mediaUrl(block?.playIcon, baseUrl);
  const platformTitle = typeof block?.platformTitle === "string" ? block.platformTitle.trim() : "";
  const platformDescription = asPlain(block?.platformDescription);
  const videoUrl = typeof block?.videoUrl === "string" ? block.videoUrl.trim() : "";

  const hasIntro = Boolean(introLine);
  const hasStores = Boolean(
    (typeof block?.appStoreLink === "string" && block.appStoreLink.trim()) ||
      (typeof block?.playStoreLink === "string" && block.playStoreLink.trim()),
  );
  const hasVideoStrip = Boolean(
    videoThumbnail || platformTitle || platformDescription || videoUrl || playIcon,
  );

  if (!logo && !hasIntro && !hasStores && !phoneImage && !hasVideoStrip) {
    return null;
  }

  return {
    logo: logo || "",
    logoAlt: mergeMediaAlt(block?.logoAlt, block?.logo) || "",
    introLine,
    appStoreLabel: typeof block?.appStoreLabel === "string" ? block.appStoreLabel.trim() : "",
    appStoreLink: typeof block?.appStoreLink === "string" ? block.appStoreLink.trim() : "",
    playStoreLink: typeof block?.playStoreLink === "string" ? block.playStoreLink.trim() : "",
    appStoreImage: appStoreImage || "",
    playStoreImage: playStoreImage || "",
    appStoreBadgeAlt: mergeMediaAlt(block?.appStoreBadgeAlt, block?.appStoreBadge) || "",
    playStoreBadgeAlt: mergeMediaAlt(block?.playStoreBadgeAlt, block?.playStoreBadge) || "",
    phoneImage: phoneImage || "",
    phoneImageAlt: mergeMediaAlt(block?.phoneImageAlt, block?.phoneImage) || "",
    backgroundMarqueeText:
      typeof block?.backgroundMarqueeText === "string" ? block.backgroundMarqueeText.trim() : "",
    videoThumbnail: videoThumbnail || "",
    videoThumbnailAlt: mergeMediaAlt(block?.videoThumbnailAlt, block?.videoThumbnail) || "",
    videoPreviewLabel:
      typeof block?.videoPreviewLabel === "string" ? block.videoPreviewLabel.trim() : "",
    playIcon: playIcon || "",
    playIconAlt: mergeMediaAlt(block?.playIconAlt, block?.playIcon) || "",
    platformTitle,
    platformDescription,
    videoUrl,
  };
}

function mapSoftwareAudience(block, baseUrl) {
  const heading = typeof block?.heading === "string" ? block.heading.trim() : "";
  const descriptionPlain = asPlain(block?.description);
  const items = (block.items || [])
    .map((it) => {
      const title = typeof it?.title === "string" ? it.title.trim() : "";
      const icon = mediaUrl(it?.icon, baseUrl);
      if (!title && !icon) return null;
      return {
        title,
        icon,
        iconAlt: mergeMediaAlt(it?.iconAlt, it?.icon) || "",
      };
    })
    .filter(Boolean);
  const sideImage = mediaUrl(block?.sideImage, baseUrl);
  const sideImageAlt = mergeMediaAlt(block?.sideImageAlt, block?.sideImage) || "";

  if (!heading && !descriptionPlain && items.length === 0 && !sideImage) {
    return null;
  }
  return { heading, descriptionPlain, items, sideImage, sideImageAlt };
}

function mapSoftwarePageFeatures(block, baseUrl) {
  const heading = typeof block?.heading === "string" ? block.heading.trim() : "";
  const descriptionPlain = asPlain(block?.description);
  const items = (block.items || [])
    .map((it) => {
      const title = typeof it?.title === "string" ? it.title.trim() : "";
      const desc = asPlain(it?.description);
      const icon = mediaUrl(it?.icon, baseUrl);
      if (!title && !desc && !icon) return null;
      const link = typeof it?.link === "string" ? it.link.trim() : "";
      return {
        title,
        desc,
        icon: icon || "",
        iconAlt: mergeMediaAlt(it?.iconAlt, it?.icon) || "",
        link,
        openInNewTab: link ? it?.openInNewTab !== false : false,
      };
    })
    .filter((it) => it.title || it.desc || it.icon);

  if (!heading && !descriptionPlain && items.length === 0) {
    return null;
  }
  return { heading, descriptionPlain, items };
}

function mapSoftwareAppLaunch(block, baseUrl) {
  const title = typeof block?.title === "string" ? block.title.trim() : "";
  const highlight = typeof block?.highlight === "string" ? block.highlight.trim() : "";
  const extraText = typeof block?.extraText === "string" ? block.extraText.trim() : "";
  const image = mediaUrl(block?.image, baseUrl);
  const imageAlt = mergeMediaAlt(block?.imageAlt, block?.image) || "";
  const appStoreLink = typeof block?.appStoreLink === "string" ? block.appStoreLink.trim() : "";
  const playStoreLink = typeof block?.playStoreLink === "string" ? block.playStoreLink.trim() : "";
  const appStoreImage = mediaUrl(block?.appStoreBadge, baseUrl);
  const playStoreImage = mediaUrl(block?.playStoreBadge, baseUrl);
  const downloadButton = mapStrapiButton(block?.downloadButton);

  if (
    !title &&
    !highlight &&
    !extraText &&
    !image &&
    !appStoreLink &&
    !playStoreLink &&
    !appStoreImage &&
    !playStoreImage &&
    !downloadButton
  ) {
    return null;
  }

  return {
    title,
    highlight,
    extraText,
    image: image || "",
    imageAlt,
    appStoreLink,
    playStoreLink,
    appStoreImage: appStoreImage || "",
    playStoreImage: playStoreImage || "",
    appStoreBadgeAlt: mergeMediaAlt(block?.appStoreBadgeAlt, block?.appStoreBadge) || "",
    playStoreBadgeAlt: mergeMediaAlt(block?.playStoreBadgeAlt, block?.playStoreBadge) || "",
    downloadButton,
  };
}

function mapSplitReveal(block) {
  const { subHead, headlineText, description } = mapSplitRevealSectionBlock(
    block,
    asPlain,
  );
  if (!subHead && !headlineText.trim() && !description) return null;
  return {
    subHead,
    headlineText,
    description,
  };
}

/**
 * Strapi `/api/softwares` JSON → serializable props for Software block renderer.
 * @param {unknown} json
 */
export function prepareSoftwarePageData(json) {
  const baseUrl = getApiBaseUrl();
  const doc = unwrapStrapiDataDocument(json) ?? {};
  const blocksRaw = doc?.Blocks ?? doc?.blocks ?? doc?.sections ?? [];
  const outBlocks = [];

  for (const block of blocksRaw) {
    const comp = block?.__component;
    if (!comp) continue;

    if (comp === "blocks.software-app-intro") {
      const mapped = mapSoftwareAppIntro(block, baseUrl);
      if (mapped) outBlocks.push({ __component: comp, block: mapped });
      continue;
    }

    if (comp === "blocks.software-audience-section") {
      const mapped = mapSoftwareAudience(block, baseUrl);
      if (mapped) outBlocks.push({ __component: comp, block: mapped });
      continue;
    }

    if (comp === "blocks.software-page-features-section") {
      const mapped = mapSoftwarePageFeatures(block, baseUrl);
      if (mapped) outBlocks.push({ __component: comp, block: mapped });
      continue;
    }

    if (comp === "blocks.software-app-launch-banner") {
      const mapped = mapSoftwareAppLaunch(block, baseUrl);
      if (mapped) outBlocks.push({ __component: comp, block: mapped });
      continue;
    }

    if (comp === "blocks.split-reveal-section") {
      const mapped = mapSplitReveal(block);
      if (mapped) outBlocks.push({ __component: comp, block: mapped });
      continue;
    }

    if (comp === "product.cta-banner-block") {
      const mapped = normalizeCtaBanner(block);
      if (mapped) outBlocks.push({ __component: comp, block: mapped });
      continue;
    }
  }

  return {
    title: typeof doc.title === "string" ? doc.title.trim() : "",
    seo: doc.seo && typeof doc.seo === "object" ? doc.seo : null,
    blocks: outBlocks,
    ...extractPageHeadFields(doc),
  };
}

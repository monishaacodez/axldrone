import { extractPageHeadFields } from "./pageHeadFields";
import { getApiBaseUrl } from "./apiUrl";
import { strapiRichTextToPlain } from "./richtext";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { unwrapStrapiHomeDocument } from "./homeApiValidation";
import {
  flattenStrapiComponent,
  unwrapRepeatableComponents,
} from "./strapiDocument";
import {
  mapSplitRevealSectionBlock,
  resolveTabLabelFromStoryItem,
} from "./highlightMarkers";

/** Plain string from Strapi text, or legacy rich-text JSON (until data is re-saved). */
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

/** @returns {"light" | "dark" | null} */
function normalizeDroneButtonTheme(raw) {
  const v = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (v === "light" || v === "dark") return v;
  return null;
}

function linkClassForDroneCard(linkIndex, theme, buttonTheme) {
  const explicit = buttonTheme === "light" || buttonTheme === "dark";
  if (explicit) {
    return buttonTheme === "light" ? "white-link" : "dark-link";
  }
  if (linkIndex === 0) return theme === "light" ? "white-link" : "dark-link";
  return "";
}

/** Buy Now CTAs stay default orange; buttonTheme applies to Learn More text links only. */
function shouldApplyButtonThemeToLink(mapped, entrySource) {
  if (mapped.type !== "link") return false;
  if (entrySource === "simple") return true;
  const label = mapped.text.trim().toLowerCase();
  if (label === "buy now" || label.startsWith("buy ")) return false;
  return true;
}

/** Unwrap Strapi component / REST envelope for button-like fields. */
function unwrapButtonRaw(btn) {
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
  return raw;
}

/** Maps Strapi `shared.button` (flat or REST `data` envelope) for nested components. */
export function mapStrapiButton(btn) {
  const raw = unwrapButtonRaw(btn);
  if (!raw) return null;
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) return null;
  const usesTypeField = Boolean(raw.IsType ?? raw.isType);
  const typeRaw = typeof raw.type === "string" ? raw.type.trim() : "";
  const type =
    usesTypeField && typeRaw && ["border-btn", "filled-btn", "link"].includes(typeRaw)
      ? typeRaw
      : "link";
  return {
    type,
    text,
    link: typeof raw.link === "string" ? raw.link.trim() : "",
    openInNewTab: Boolean(raw.openInNewTab ?? raw.OpenInNewTab),
  };
}

/** Maps `shared.simple-button` — always renders as default text link on the frontend. */
export function mapStrapiSimpleButton(btn) {
  const raw = unwrapButtonRaw(btn);
  if (!raw) return null;
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) return null;
  return {
    type: "link",
    text,
    link: typeof raw.link === "string" ? raw.link.trim() : "",
    openInNewTab: Boolean(raw.openInNewTab ?? raw.OpenInNewTab),
  };
}

/** Hero-style ActionButton props for Our Drones cards (matches banner type → variant mapping). */
function mapDroneCardAction(mapped, linkIndex, theme, buttonTheme, entrySource) {
  const { type, text, link, openInNewTab } = mapped;
  if (type === "border-btn") {
    return {
      type: "border-btn",
      text,
      link,
      openInNewTab,
      variant: "orange-border arrow-btn-blk",
    };
  }
  if (type === "filled-btn") {
    return {
      type: "filled-btn",
      text,
      link,
      openInNewTab,
      variant: "white-filled-arrow",
    };
  }
  const className = shouldApplyButtonThemeToLink(mapped, entrySource)
    ? linkClassForDroneCard(linkIndex, theme, buttonTheme)
    : "";
  return {
    type: "link",
    text,
    link,
    openInNewTab,
    className,
  };
}

function mapDroneCardLinks(card, theme, buttonTheme) {
  const entries = [];
  for (const btn of card?.textLinks || []) {
    entries.push({ source: "simple", raw: btn });
  }
  for (const btn of card?.links || []) {
    entries.push({ source: "button", raw: btn });
  }

  let linkStyleIndex = 0;
  return entries
    .map((entry) => {
      const mapped =
        entry.source === "simple"
          ? mapStrapiSimpleButton(entry.raw)
          : mapStrapiButton(entry.raw);
      if (!mapped) return null;
      const action = mapDroneCardAction(
        mapped,
        linkStyleIndex,
        theme,
        buttonTheme,
        entry.source,
      );
      if (mapped.type === "link" && shouldApplyButtonThemeToLink(mapped, entry.source)) {
        linkStyleIndex += 1;
      }
      return action;
    })
    .filter(Boolean);
}

function mapDroneCard(card, baseUrl) {
  const theme = card?.theme || "dark";
  const buttonTheme = normalizeDroneButtonTheme(card?.buttonTheme);
  const links = mapDroneCardLinks(card, theme, buttonTheme);
  const title = typeof card?.title === "string" ? card.title.trim() : "";
  return {
    title,
    desc: asPlain(card?.description),
    image: mediaUrl(card?.image, baseUrl),
    imageAlt: mergeMediaAlt(card?.imageAlt, card?.image) || "",
    theme,
    links,
  };
}

function normalizeBannerMediaType(item) {
  if (item?.isVideo === true || item?.useVideo === true) return "video";
  if (item?.isVideo === false || item?.useVideo === false) return "image";

  const raw = [
    item?.type,
    item?.mediaType,
    item?.bannerType,
    item?.backgroundType,
  ].find((value) => typeof value === "string" && value.trim());
  const normalized = raw?.trim().toLowerCase();
  if (normalized === "image" || normalized === "video") return normalized;
  return null;
}

function resolveBannerVideoPoster(item, baseUrl) {
  const dedicated =
    resolveMediaUrl(item?.videoPoster) ||
    resolveMediaUrl(item?.VideoPoster) ||
    resolveMediaUrl(item?.posterImage) ||
    resolveMediaUrl(item?.PosterImage) ||
    resolveMediaUrl(item?.backgroundPosterImage) ||
    resolveMediaUrl(item?.BackgroundPosterImage) ||
    resolveMediaUrl(item?.heroPoster) ||
    resolveMediaUrl(item?.bannerPoster) ||
    resolveMediaUrl(item?.poster) ||
    mediaUrl(item?.videoPoster, baseUrl) ||
    mediaUrl(item?.posterImage, baseUrl) ||
    "";
  if (dedicated) return dedicated;

  // Legacy CMS entries stored the video poster in backgroundImage.
  if (resolveBannerVideoUrl(item, baseUrl)) {
    return resolveBannerBackgroundImage(item, baseUrl);
  }
  return "";
}

function hasDedicatedVideoPosterField(item, baseUrl) {
  return Boolean(
    resolveMediaUrl(item?.videoPoster) ||
      resolveMediaUrl(item?.VideoPoster) ||
      resolveMediaUrl(item?.posterImage) ||
      resolveMediaUrl(item?.PosterImage) ||
      resolveMediaUrl(item?.backgroundPosterImage) ||
      resolveMediaUrl(item?.BackgroundPosterImage) ||
      resolveMediaUrl(item?.heroPoster) ||
      resolveMediaUrl(item?.bannerPoster) ||
      resolveMediaUrl(item?.poster) ||
      mediaUrl(item?.videoPoster, baseUrl) ||
      mediaUrl(item?.posterImage, baseUrl),
  );
}

function resolveBannerBackgroundImage(item, baseUrl) {
  return (
    resolveMediaUrl(item?.backgroundImage) ||
    resolveMediaUrl(item?.BackgroundImage) ||
    resolveMediaUrl(item?.droneImage) ||
    resolveMediaUrl(item?.DroneImage) ||
    mediaUrl(item?.backgroundImage, baseUrl) ||
    mediaUrl(item?.droneImage, baseUrl) ||
    ""
  );
}

function resolveBannerVideoUrl(item, baseUrl) {
  const fromMedia =
    resolveMediaUrl(item?.backgroundVideo) ||
    resolveMediaUrl(item?.BackgroundVideo) ||
    "";
  if (fromMedia) return fromMedia;

  const raw = [item?.backgroundVideoUrl, item?.BackgroundVideoUrl, item?.videoUrl, item?.video]
    .find((value) => typeof value === "string" && value.trim());
  if (!raw) return "";
  return resolveMediaUrl(raw.trim()) || mediaUrl({ url: raw.trim() }, baseUrl);
}

function mapBannerToSlides(banner, baseUrl) {
  const slides = unwrapRepeatableComponents(banner).map((rawItem) => {
    const item = flattenStrapiComponent(rawItem) || {};
    const videoPoster = resolveBannerVideoPoster(item, baseUrl);
    const backgroundImage = resolveBannerBackgroundImage(item, baseUrl);
    const videoUrl = resolveBannerVideoUrl(item, baseUrl);
    const mediaType = normalizeBannerMediaType(item);
    const dedicatedVideoPoster = hasDedicatedVideoPosterField(item, baseUrl);
    const legacyVideoPosterOnly =
      Boolean(videoUrl && backgroundImage && !dedicatedVideoPoster);
    const bannerImageAlt =
      mergeMediaAlt(item?.backgroundImageAlt, item?.backgroundImage) ||
      mergeMediaAlt(item?.droneImageAlt, item?.droneImage) ||
      "";
    const posterImageAlt =
      mergeMediaAlt(item?.videoPosterAlt, item?.videoPoster) ||
      mergeMediaAlt(item?.posterImageAlt, item?.posterImage) ||
      mergeMediaAlt(item?.backgroundPosterImageAlt, item?.backgroundPosterImage) ||
      bannerImageAlt;

    const mappedButtons = (item?.buttons || [])
      .map(mapStrapiButton)
      .filter(Boolean);

    let type = "video";
    let src = "";
    let poster = "";

    if (mediaType === "video" && videoUrl) {
      type = "video";
      src = videoUrl;
      poster = videoPoster;
    } else if (backgroundImage && !legacyVideoPosterOnly) {
      type = "image";
      src = backgroundImage;
    } else if (videoUrl) {
      type = "video";
      src = videoUrl;
      poster = videoPoster;
    } else if (videoPoster) {
      type = "image";
      src = videoPoster;
    }

    return {
      type,
      src,
      poster,
      title: typeof item?.title === "string" ? item.title.trim() : "",
      desc: asPlain(item?.description),
      bannerImageAlt,
      posterImageAlt: type === "video" ? posterImageAlt : "",
      btn1: mappedButtons[0] || null,
      btn2: mappedButtons[1] || null,
    };
  });
  const withMedia = slides.filter((s) => s.src);
  if (withMedia.length === 0) return null;
  return withMedia;
}

/**
 * Strapi /api/home JSON → serializable props for HomePageView + block registry.
 */
export function prepareHomePageData(json) {
  const baseUrl = getApiBaseUrl();
  const home = unwrapStrapiHomeDocument(json) ?? {};
  const blocksRaw = home?.sections || home?.Blocks || home?.blocks || [];
  const banner = home?.banner || [];

  const heroSlides = mapBannerToSlides(banner, baseUrl);
  const outBlocks = [];

  for (const block of blocksRaw) {
    const comp = block?.__component;
    if (!comp) continue;

    if (comp === "blocks.split-reveal-section") {
      const { subHead, headlineText, description } = mapSplitRevealSectionBlock(
        block,
        asPlain,
      );
      if (!subHead && !headlineText.trim() && !description) continue;
      outBlocks.push({
        __component: comp,
        block: {
          subHead,
          headlineText,
          description,
        },
      });
      continue;
    }

    if (comp === "blocks.our-drones") {
      const drones = (block.drones || [])
        .map((c) => mapDroneCard(c, baseUrl))
        .filter((d) => d.image);
      if (drones.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: {
          sectionTitle: typeof block.sectionTitle === "string" ? block.sectionTitle.trim() : "",
          description: asPlain(block.description),
          drones,
        },
      });
      continue;
    }

    if (comp === "blocks.solutions-section") {
      const items = (block.items || [])
        .map((it) => {
          const rawLink =
            typeof it?.link === "string"
              ? it.link
              : typeof it?.Link === "string"
                ? it.Link
                : "";
          const href = rawLink.trim();
          return {
            title: typeof it?.title === "string" ? it.title.trim() : "",
            desc: asPlain(it?.description),
            image: mediaUrl(it?.image, baseUrl),
            imageAlt: mergeMediaAlt(it?.imageAlt, it?.image) || "",
            href,
            openInNewTab: href ? it?.openInNewTab !== false : false,
          };
        })
        .filter((it) => it.image);
      if (items.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: {
          heading: typeof block.heading === "string" ? block.heading.trim() : "",
          descriptionPlain: asPlain(block.description),
          items,
        },
      });
      continue;
    }

    if (comp === "blocks.build-section") {
      const imageUrl = mediaUrl(block?.image, baseUrl);
      const btn = mapStrapiButton(block?.buttons?.[0]);
      if (!imageUrl) continue;
      outBlocks.push({
        __component: comp,
        block: {
          title: typeof block.heading === "string" ? block.heading.trim() : "",
          descriptionPlain: asPlain(block.description),
          imageUrl,
          imageAlt: mergeMediaAlt(block?.imageAlt, block?.image) || "",
          ctaText: btn?.text || "",
          ctaLink: btn?.link || "",
          type: btn?.type || "link",
          openInNewTab: Boolean(btn?.openInNewTab),
        },
      });
      continue;
    }

    if (comp === "blocks.drone-components-section") {
      const items = (block.items || [])
        .map((it) => ({
          title: typeof it?.title === "string" ? it.title.trim() : "",
          desc: asPlain(it?.description),
          image: mediaUrl(it?.image, baseUrl),
          imageAlt: mergeMediaAlt(it?.imageAlt, it?.image) || "",
          button: mapStrapiButton(it?.button),
        }))
        .filter((it) => it.image);
      if (items.length === 0) continue;
      const btn = mapStrapiButton(block?.buttons?.[0]);
      outBlocks.push({
        __component: comp,
        block: {
          heading: typeof block.heading === "string" ? block.heading.trim() : "",
          descriptionPlain: asPlain(block.description),
          ctaText: btn?.text || "",
          ctaLink: btn?.link || "",
          ctaType: btn?.type || "link",
          openInNewTab: Boolean(btn?.openInNewTab),
          items,
        },
      });
      continue;
    }

    if (comp === "blocks.software-features-section") {
      const items = (block.items || [])
        .map((it) => {
          const rawLink =
            typeof it?.Link === "string"
              ? it.Link
              : typeof it?.link === "string"
                ? it.link
                : "";
          const link = rawLink.trim();
          return {
            title: typeof it?.title === "string" ? it.title.trim() : "",
            desc: asPlain(it?.description),
            image: mediaUrl(it?.image, baseUrl),
            imageAlt: mergeMediaAlt(it?.imageAlt, it?.image) || "",
            link,
            openInNewTab: link ? it?.openInNewTab !== false : false,
          };
        })
        .filter((it) => it.image);
      if (items.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: {
          heading: typeof block.heading === "string" ? block.heading.trim() : "",
          descriptionPlain: asPlain(block.description),
          items,
        },
      });
      continue;
    }

    if (comp === "blocks.story-section") {
      const slides = (block.items || [])
        .map((it) => {
          let tabLabel = resolveTabLabelFromStoryItem(it, asPlain);
          if (!tabLabel) tabLabel = asPlain(it.desc);
          return {
            tabLabel,
            video: typeof it?.video === "string" ? it.video.trim() : "",
          };
        })
        .filter((s) => s.video && s.tabLabel);
      if (slides.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: {
          heading: typeof block.heading === "string" ? block.heading.trim() : "",
          subHead: typeof block.subHead === "string" ? block.subHead.trim() : "",
          ctaText: typeof block.ctaText === "string" ? block.ctaText.trim() : "",
          ctaLink: typeof block.ctaLink === "string" ? block.ctaLink.trim() : "",
          slides,
        },
      });
      continue;
    }

    if (comp === "blocks.testimonials-section") {
      const items = (block.items || [])
        .map((it) => ({
          quote: asPlain(it?.quote),
          name: typeof it?.name === "string" ? it.name.trim() : "",
          role: typeof it?.role === "string" ? it.role.trim() : "",
          image: mediaUrl(it?.image, baseUrl),
          imageAlt: mergeMediaAlt(it?.imageAlt, it?.image) || "",
        }))
        .filter((it) => it.quote);
      if (items.length === 0) continue;
      outBlocks.push({ __component: comp, block: { items } });
      continue;
    }

    if (comp === "blocks.partner-logos-section") {
      const logos = (block.logos || [])
        .map((l) => ({
          src: mediaUrl(l?.src, baseUrl),
          alt: mergeMediaAlt(l?.alt, l?.src) || "",
        }))
        .filter((l) => l.src);
      if (logos.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: {
          title: typeof block.heading === "string" ? block.heading.trim() : "",
          desc: asPlain(block.description),
          logos,
        },
      });
      continue;
    }

    if (comp === "blocks.news-section") {
      const items = (block.items || [])
        .map((it) => ({
          title: typeof it?.title === "string" ? it.title.trim() : "",
          desc: asPlain(it?.desc),
          image: mediaUrl(it?.image, baseUrl),
          imageAlt: mergeMediaAlt(it?.imageAlt, it?.image) || "",
          link: typeof it?.link === "string" ? it.link.trim() : "",
          button: mapStrapiButton(it?.button),
        }))
        .filter((it) => it.image);
      if (items.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: {
          heading: typeof block.heading === "string" ? block.heading.trim() : "",
          descriptionPlain: asPlain(block.description),
          ctaText: typeof block.ctaText === "string" ? block.ctaText.trim() : "",
          ctaLink: typeof block.ctaLink === "string" ? block.ctaLink.trim() : "",
          ctaOpenInNewTab: Boolean(block.ctaOpenInNewTab ?? block.CtaOpenInNewTab),
          items,
        },
      });
      continue;
    }

    if (comp === "blocks.faq-section") {
      const items = (block.items || [])
        .map((it) => ({
          question: typeof it?.question === "string" ? it.question.trim() : "",
          answer: asPlain(it?.answer),
        }))
        .filter((it) => it.question && it.answer);
      if (items.length === 0) continue;
      const ctaTitle = typeof block.ctaTitle === "string" ? block.ctaTitle.trim() : "";
      const ctaDescription = asPlain(block.ctaDescription);
      const ctaButtonText = typeof block.ctaButtonText === "string" ? block.ctaButtonText.trim() : "";
      const ctaButtonLink = typeof block.ctaButtonLink === "string" ? block.ctaButtonLink.trim() : "";
      outBlocks.push({
        __component: comp,
        block: {
          title: typeof block.heading === "string" && block.heading.trim() ? block.heading.trim() : "",
          desc: asPlain(block.description),
          items,
          ctaTitle,
          ctaDescription,
          ctaButtonText,
          ctaButtonLink,
        },
      });
      continue;
    }

    if (comp === "blocks.industry-logos-section") {
      const logos = (block.logos || [])
        .map((l) => ({
          src: mediaUrl(l?.src, baseUrl),
          alt: mergeMediaAlt(l?.alt, l?.src) || "",
        }))
        .filter((l) => l.src);
      if (logos.length === 0) continue;
      outBlocks.push({ __component: comp, block: { logos } });
      continue;
    }

    if (comp === "blocks.cta-section") {
      const title = typeof block.title === "string" ? block.title.trim() : "";
      const descriptionPlain = asPlain(block.description);
      const actions = (block.buttons || [])
        .map(mapStrapiButton)
        .filter(Boolean);
      if (!title && !descriptionPlain && actions.length === 0) continue;
      outBlocks.push({
        __component: comp,
        block: { title, descriptionPlain, actions },
      });
      continue;
    }

    // unknown blocks skipped silently
  }

  return {
    heroSlides: heroSlides || [],
    blocks: outBlocks,
    seo: home?.seo ?? null,
    ...extractPageHeadFields(home),
  };
}

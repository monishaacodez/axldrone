import { extractPageHeadFields } from "./pageHeadFields";
import { getApiBaseUrl } from "./apiUrl";
import { unwrapStrapiDataDocument, flattenStrapiComponent } from "./strapiDocument";
import { normalizeCtaBanner } from "./normalizeProduct";
import { normalizePartnerBanner } from "./normalizePartnerData";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { strapiRichTextToPlain } from "./richtext";

function asPlain(value) {
  if (value == null) return "";
  if (typeof value === "string") return value.trim();
  return String(value).trim();
}

/** @deprecated prefer resolveMediaUrl — kept for call sites that pass baseUrl */
function mediaUrl(media, base) {
  const resolved = resolveMediaUrl(media);
  if (resolved) return resolved;
  const url = media?.url || media?.data?.attributes?.url || media?.data?.url || "";
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const b = base.replace(/\/$/, "");
  return url.startsWith("/") ? `${b}${url}` : `${b}/${url}`;
}

function mapCtaForBanner(block) {
  const mapped = normalizeCtaBanner(block);
  if (!mapped) return null;
  return {
    titleLine1: mapped.titleLine1,
    titleLine2: mapped.titleLine2,
    description: mapped.description,
    action: mapped.button,
  };
}

function mapSupportHero(block, baseUrl) {
  const m = flattenStrapiComponent(block);
  if (!m) return null;
  const title = asPlain(m.title);
  const subtitle = asPlain(m.subtitle);
  const image = mediaUrl(m.image, baseUrl);
  const imageAlt = asPlain(m.imageAlt);
  const showBack = Boolean(m.showBackLink);
  const backLink =
    showBack && asPlain(m.backLinkHref) && asPlain(m.backLinkText)
      ? { href: asPlain(m.backLinkHref), text: asPlain(m.backLinkText) }
      : null;

  if (!title && !subtitle && !image && !backLink) return null;

  return { title, subtitle, image, imageAlt, backLink };
}

function mapDetailHeroFromFields(detail, baseUrl) {
  const title = asPlain(detail.heroTitle);
  const subtitle = asPlain(detail.heroSubtitle);
  const image = mediaUrl(detail.heroImage, baseUrl);
  const imageAlt =
    resolveMediaAlt(detail.heroImage) || title;
  const showBack = detail.showBackLink !== false;
  const backLink =
    showBack && asPlain(detail.backLinkHref) && asPlain(detail.backLinkText)
      ? { href: asPlain(detail.backLinkHref), text: asPlain(detail.backLinkText) }
      : null;

  if (!title && !subtitle && !image && !backLink) return null;

  return { title, subtitle, image, imageAlt, backLink };
}

/**
 * Listing banner: top-level Support fields first, then Support Hero block (CMS seed uses the block).
 * @param {Record<string, unknown> | null} doc
 * @param {ReturnType<typeof mapSupportHero> | null} hero
 */
export function resolveSupportListingBanner(doc, hero) {
  const fromTopLevel = normalizePartnerBanner(doc);
  const fromHero = mapHeroToListingBanner(hero);

  if (fromTopLevel && fromHero) {
    return {
      title: fromTopLevel.title || fromHero.title,
      lead: fromTopLevel.lead || fromHero.lead,
      image: fromTopLevel.image || fromHero.image,
      imageAlt: fromTopLevel.imageAlt || fromHero.imageAlt,
      ...(fromHero.backLink ? { backLink: fromHero.backLink } : {}),
    };
  }

  return fromTopLevel || fromHero;
}

/** Maps support listing/detail hero fields to ListingBanner `data` shape. */
export function mapHeroToListingBanner(hero) {
  if (!hero || typeof hero !== "object") return null;
  const title = asPlain(hero.title);
  const lead = asPlain(hero.subtitle);
  const image = asPlain(hero.image);
  const imageAlt = asPlain(hero.imageAlt) || title;
  const backLink =
    hero.backLink &&
    asPlain(hero.backLink.href) &&
    asPlain(hero.backLink.text)
      ? { href: asPlain(hero.backLink.href), text: asPlain(hero.backLink.text) }
      : null;

  if (!title && !lead && !image && !backLink) return null;

  return {
    title,
    lead,
    image,
    imageAlt,
    ...(backLink ? { backLink } : {}),
  };
}

function mapDownloadModal(raw, baseUrl) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const panelLogo = mediaUrl(m.panelLogo, baseUrl);
  const panelLogoAlt = asPlain(m.panelLogoAlt);
  const panelHeading = asPlain(m.panelHeading);
  const panelText = asPlain(m.panelText);
  const formHeading = asPlain(m.formHeading);
  const formIntro = asPlain(m.formIntro);
  const nameLabel = asPlain(m.nameLabel);
  const emailLabel = asPlain(m.emailLabel);
  const mobileLabel = asPlain(m.mobileLabel);
  const submitButtonText = asPlain(m.submitButtonText);

  const hasContent =
    panelLogo ||
    panelHeading ||
    panelText ||
    formHeading ||
    formIntro ||
    nameLabel ||
    emailLabel ||
    mobileLabel ||
    submitButtonText;

  if (!hasContent) return null;

  return {
    panelLogo,
    panelLogoAlt,
    panelHeading,
    panelText,
    formHeading,
    formIntro,
    nameLabel,
    emailLabel,
    mobileLabel,
    submitButtonText,
  };
}

function mapCatalogCategories(block) {
  const m = flattenStrapiComponent(block);
  if (!m) return [];
  const rows = Array.isArray(m.categories) ? m.categories : [];
  return rows
    .map((row) => {
      const c = flattenStrapiComponent(row) || row;
      const id = asPlain(c.categoryKey);
      const label = asPlain(c.label);
      if (!id || !label) return null;
      return { id, label };
    })
    .filter(Boolean);
}

function resolveResourceHref(m, baseUrl) {
  const external = asPlain(m.externalLink);
  if (external) {
    if (/^https?:\/\//i.test(external)) return external;
    return external.startsWith("/") ? external : `/${external}`;
  }
  return resolveMediaUrl(m.file) || mediaUrl(m.file, baseUrl);
}

function mapResourceItem(row, baseUrl, index = 0) {
  const m = flattenStrapiComponent(row) || row;
  if (!m || typeof m !== "object") return null;

  const title = asPlain(m.title);
  if (!title) return null;

  const href = resolveResourceHref(m, baseUrl);
  const description =
    strapiRichTextToPlain(m.description) || asPlain(m.description);
  const baseId =
    m.documentId != null
      ? String(m.documentId)
      : m.id != null
        ? String(m.id)
        : title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return {
    id: `${baseId}-${index}`,
    title,
    description,
    href,
    canDownload: Boolean(href),
    openInNewTab: m.openInNewTab !== false,
    isExternal: Boolean(m.isExternal),
  };
}

function mapDetailPage(detailRaw, baseUrl, productTitle, listingCta, cardImageFallback = "") {
  const detail = flattenStrapiComponent(detailRaw);
  if (!detail) return null;

  const showcaseTitle = asPlain(detail.showcaseTitle);
  const showcaseDescription = asPlain(detail.showcaseDescription);
  const backgroundWord = asPlain(detail.backgroundWord);
  const showcaseImage =
    resolveMediaUrl(detail.showcaseImage) ||
    mediaUrl(detail.showcaseImage, baseUrl) ||
    cardImageFallback;
  const showcaseImageAlt =
    asPlain(detail.showcaseImageAlt) ||
    resolveMediaAlt(detail.showcaseImage) ||
    showcaseTitle ||
    productTitle;

  const downloadsRaw = Array.isArray(detail.downloads)
    ? detail.downloads
    : Array.isArray(detail.Downloads)
      ? detail.Downloads
      : [];
  const downloads = downloadsRaw
    .map((row, index) => mapResourceItem(row, baseUrl, index))
    .filter(Boolean);

  const ctaBanner = detail.ctaBanner ? mapCtaForBanner(detail.ctaBanner) : listingCta;

  const hasShowcase =
    showcaseTitle || showcaseDescription || backgroundWord || showcaseImage;
  const hasHeroFields =
    asPlain(detail.heroTitle) ||
    asPlain(detail.heroSubtitle) ||
    mediaUrl(detail.heroImage, baseUrl) ||
    detail.showBackLink === true;

  if (!hasShowcase && !downloads.length && !ctaBanner && !hasHeroFields) {
    return null;
  }

  return {
    seo: detail.seo && typeof detail.seo === "object" ? detail.seo : null,
    detailFields: detail,
    showcase: hasShowcase
      ? {
          title: showcaseTitle,
          description: showcaseDescription,
          backgroundWord,
          image: showcaseImage,
          imageAlt: showcaseImageAlt || showcaseTitle || productTitle,
        }
      : null,
    downloads,
    ctaBanner,
  };
}

function mapCatalogProduct(row, baseUrl, listingCta) {
  const p = flattenStrapiComponent(row) || row;
  if (!p) return null;

  const slug = asPlain(p.slug);
  const title = asPlain(p.title);
  const categoryKey = asPlain(p.categoryKey);
  const image = mediaUrl(p.cardImage, baseUrl);
  if (!slug || !title || !categoryKey || !image) return null;

  const description = asPlain(p.cardDescription);
  const downloadLabel = asPlain(p.downloadButtonLabel);
  const detailPage = mapDetailPage(p.detailPage, baseUrl, title, listingCta, image);

  return {
    id: slug,
    slug,
    title,
    description,
    image,
    imageAlt: asPlain(p.cardImageAlt) || resolveMediaAlt(p.cardImage) || "",
    downloadHref: "#",
    ...(downloadLabel ? { downloadLabel } : {}),
    categoryKey,
    detailPage,
  };
}

function mapCatalogBlock(block, baseUrl, listingCta) {
  const m = flattenStrapiComponent(block);
  if (!m) return { tabs: [], itemsByTab: {}, productsBySlug: {} };

  const tabs = mapCatalogCategories(block);
  const productsRaw = Array.isArray(m.products) ? m.products : [];
  const itemsByTab = {};
  const productsBySlug = {};

  for (const row of productsRaw) {
    const product = mapCatalogProduct(row, baseUrl, listingCta);
    if (!product) continue;
    const key = product.categoryKey;
    if (!itemsByTab[key]) itemsByTab[key] = [];
    const { categoryKey, detailPage, slug, ...card } = product;
    itemsByTab[key].push(card);
    productsBySlug[slug] = { ...product, detailPage };
  }

  return { tabs, itemsByTab, productsBySlug };
}

/**
 * @param {unknown} supportJson
 */
export function prepareSupportListingPayload(supportJson) {
  const baseUrl = getApiBaseUrl();
  const doc = unwrapStrapiDataDocument(supportJson);
  const blocks = Array.isArray(doc?.Blocks)
    ? doc.Blocks
    : Array.isArray(doc?.blocks)
      ? doc.blocks
      : [];

  let hero = null;
  let ctaBanner = null;
  let catalog = { tabs: [], itemsByTab: {}, productsBySlug: {} };

  for (const block of blocks) {
    const comp = block?.__component;
    if (comp === "blocks.support-hero") {
      hero = mapSupportHero(block, baseUrl);
    }
    if (comp === "product.cta-banner-block") {
      ctaBanner = mapCtaForBanner(block);
    }
    if (comp === "blocks.support-catalog") {
      catalog = mapCatalogBlock(block, baseUrl, ctaBanner);
    }
  }

  const tabs = catalog.tabs;
  const itemsByTab = catalog.itemsByTab;
  const productsBySlug = catalog.productsBySlug;
  const banner = resolveSupportListingBanner(doc, hero);

  return {
    title: asPlain(doc?.title),
    seo: doc?.seo && typeof doc.seo === "object" ? doc.seo : null,
    ...extractPageHeadFields(doc),
    banner,
    hero,
    tabs,
    itemsByTab,
    productsBySlug,
    downloadModal: mapDownloadModal(doc?.downloadModal, baseUrl),
    ctaBanner,
  };
}

/**
 * @param {ReturnType<typeof mapCatalogProduct>} catalogProduct
 */
export function prepareSupportDetailFromCatalogProduct(
  catalogProduct,
  { listingBannerFallback = null } = {},
) {
  if (!catalogProduct?.detailPage) return null;

  const { detailPage, title, slug, description } = catalogProduct;
  const detail = detailPage.detailFields;
  const hero = mapDetailHeroFromFields(detail, getApiBaseUrl());
  const listingBanner =
    mapHeroToListingBanner(hero) ||
    listingBannerFallback ||
    null;
  const showcase = detailPage.showcase;

  const detailPayload = {
    id: slug,
    description,
    downloads: detailPage.downloads || [],
  };

  if (showcase?.title) detailPayload.title = showcase.title;
  else if (title) detailPayload.title = title;

  if (showcase?.description) detailPayload.detailDescription = showcase.description;
  if (showcase?.backgroundWord) detailPayload.backgroundWord = showcase.backgroundWord;
  const showcaseImage =
    showcase?.image?.trim() || catalogProduct.image?.trim() || "";
  if (showcaseImage) detailPayload.showcaseImage = showcaseImage;
  if (showcase?.imageAlt) detailPayload.showcaseImageAlt = showcase.imageAlt;

  const hasDetailContent =
    detailPayload.title ||
    detailPayload.detailDescription ||
    detailPayload.backgroundWord ||
    detailPayload.showcaseImage ||
    (detailPayload.downloads?.length ?? 0) > 0;

  if (!hasDetailContent && !listingBanner && !detailPage.ctaBanner) {
    return null;
  }

  return {
    slug,
    title: detailPayload.title || title || slug,
    seo: detailPage.seo,
    listingBanner,
    detail: detailPayload,
    ctaBanner: detailPage.ctaBanner,
  };
}

export function findCatalogProductBySlug(supportJson, slug) {
  const listing = prepareSupportListingPayload(supportJson);
  const normalized = typeof slug === "string" ? slug.trim().toLowerCase() : "";
  if (!normalized) return null;

  const products = listing.productsBySlug || {};
  const match = Object.entries(products).find(
    ([key]) => key.toLowerCase() === normalized,
  );
  return match ? match[1] : null;
}

export function getCatalogProductSlugs(supportJson) {
  const listing = prepareSupportListingPayload(supportJson);
  return Object.keys(listing.productsBySlug || {});
}

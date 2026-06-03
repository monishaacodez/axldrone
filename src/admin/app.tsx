import type { StrapiApp } from "@strapi/strapi/admin";

/**
 * Admin labels for shared SEO component (all content types using `shared.seo`).
 */
export default {
  config: {
    translations: {
      en: {
        "content-manager.components.shared.seo.canonicalURL.label":
          "Canonical URL",
        "content-manager.components.SharedSeo.canonicalURL.label":
          "Canonical URL",
        "content-manager.components.shared.seo.slug.label": "Canonical URL",
        "content-manager.components.SharedSeo.slug.label": "Canonical URL",
        "content-manager.components.shared.seo.extraSeoHead.label":
          "Extra SEO (head markup)",
        "content-manager.components.SharedSeo.extraSeoHead.label":
          "Extra SEO (head markup)",
      },
    },
  },
  bootstrap(_app: StrapiApp) {},
};

import type { StrapiApp } from "@strapi/strapi/admin";
import { Download, Filter } from "@strapi/icons";
import FormExportListAction from "./components/FormExportListAction";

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
        "content-manager.components.shared.seo.metaImageAlt.label":
          "Meta image alt text",
        "content-manager.components.SharedSeo.metaImageAlt.label":
          "Meta image alt text",
        "content-manager.components.shared.seo.metaImageAlt.description":
          "Alt text for the share image. Shown as og:image:alt and twitter:image:alt in the page head.",
        "content-manager.components.SharedSeo.metaImageAlt.description":
          "Alt text for the share image. Shown as og:image:alt and twitter:image:alt in the page head.",
        "content-manager.content-types.api::global.global.mailchimpSubscribeUrl.label":
          "Mailchimp subscribe URL",
        "content-manager.content-types.api::global.global.mailchimpSubscribeUrl.description":
          "Paste the form action URL from Mailchimp (Audience → Signup forms → Embedded forms). Powers the footer newsletter form.",
        "form-export.plugin.name": "Form exports",
        "support-category-key.label": "Category key",
        "support-category-key.description":
          "Tab this product appears under (from Categories in this catalog block).",
        "support-category-key.select.placeholder": "Select a category tab",
        "support-category-key.select.empty":
          "Add tab categories in this catalog block first",
        "support-category-key.hint":
          "Loaded from Categories in this Support catalog block.",
        "support-category-key.hint.empty":
          "Add at least one category row above, then select its Category key here.",
      },
    },
  },
  register(app: StrapiApp) {
    app.customFields.register({
      name: "support-category-key",
      type: "string",
      intlLabel: {
        id: "support-category-key.label",
        defaultMessage: "Category key",
      },
      intlDescription: {
        id: "support-category-key.description",
        defaultMessage:
          "Tab this product appears under (from Categories in this catalog block).",
      },
      icon: Filter,
      components: {
        Input: async () =>
          import("./components/SupportCategoryKeyInput").then((module) => ({
            default: module.default,
          })),
      },
    });
  },
  bootstrap(app: StrapiApp) {
    const contentManager = app.getPlugin("content-manager");
    contentManager.injectComponent("listView", "actions", {
      name: "form-export-csv",
      Component: FormExportListAction,
    });

    app.addMenuLink({
      to: "plugins/form-export",
      icon: Download,
      intlLabel: {
        id: "form-export.plugin.name",
        defaultMessage: "Form exports",
      },
      Component: () =>
        import("../plugins/form-export/admin/src/pages/HomePage"),
      position: 3,
    });
  },
};

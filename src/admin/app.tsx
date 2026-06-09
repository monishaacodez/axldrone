import type { StrapiApp } from "@strapi/strapi/admin";
import { Download } from "@strapi/icons";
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
        "form-export.plugin.name": "Form exports",
      },
    },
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

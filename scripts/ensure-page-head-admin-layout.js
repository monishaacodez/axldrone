"use strict";

/**
 * Groups page-head fields (title, metaKeywords, seo, customCss) at the top of the
 * Content Manager edit form so new fields are not stranded below Blocks.
 */

const CM_STORE = "content_manager_configuration_content_types";

/** @type {{ key: string, mainField?: string, head: string[], tail: string[] }[]} */
const CONTENT_TYPES = [
  {
    key: "api::rent-a-drone.rent-a-drone",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["Blocks"],
  },
  {
    key: "api::home.home",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["banner", "sections", "Blocks"],
  },
  {
    key: "api::contact.contact",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["notificationEmail", "Blocks"],
  },
  {
    key: "api::career.career",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["Blocks"],
  },
  {
    key: "api::blog-listing.blog-listing",
    mainField: "BannerTitle",
    head: ["metaKeywords", "seo", "customCss"],
    tail: ["BannerTitle", "BannerDescription", "BannerImage", "Blocks"],
  },
  {
    key: "api::news-listing.news-listing",
    mainField: "BannerTitle",
    head: ["metaKeywords", "seo", "customCss"],
    tail: ["BannerTitle", "BannerDescription", "BannerImage", "BannerImageAlt", "ListingGridTitle", "Blocks"],
  },
  {
    key: "api::case.case",
    mainField: "BannerTitle",
    head: ["metaKeywords", "seo", "customCss"],
    tail: ["BannerTitle", "BannerDescription", "BannerImage", "Blocks"],
  },
  {
    key: "api::about.about",
    mainField: "BannerTitle",
    head: ["metaKeywords", "seo", "customCss"],
    tail: ["BannerTitle", "BannerDescription", "BannerImage", "Blocks"],
  },
  {
    key: "api::team.team",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["BannerTitle", "BannerDescription", "BannerImage", "BannerImageAlt", "Blocks"],
  },
  {
    key: "api::support.support",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["bannerTitle", "bannerDescription", "downloadModal", "Blocks"],
  },
  {
    key: "api::software.software",
    mainField: "title",
    head: ["title", "slug", "seo", "customCss"],
    tail: ["Blocks"],
  },
  {
    key: "api::product.product",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["slug", "Blocks"],
  },
  {
    key: "api::component-page.component-page",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["slug", "Blocks"],
  },
  {
    key: "api::industry.industry",
    mainField: "Title",
    head: ["metaKeywords", "seo", "customCss"],
    tail: ["Title", "Description", "slug", "Blocks"],
  },
  {
    key: "api::partner.partner",
    mainField: "title",
    head: ["title", "metaKeywords", "seo", "customCss"],
    tail: ["Blocks"],
  },
  {
    key: "api::page.page",
    mainField: "title",
    head: ["title", "slug", "metaKeywords", "seo", "customCss", "banner"],
    tail: ["Blocks"],
  },
];

function fieldMeta(label, description = "") {
  return {
    edit: {
      label,
      description,
      placeholder: "",
      visible: true,
      editable: true,
    },
    list: { label, searchable: true, sortable: true },
  };
}

function buildEditLayout(head, tail) {
  const edit = [];
  let rest = [...head];

  if (rest.includes("title") && rest.includes("metaKeywords")) {
    edit.push([
      { name: "title", size: 6 },
      { name: "metaKeywords", size: 6 },
    ]);
    rest = rest.filter((n) => n !== "title" && n !== "metaKeywords");
  }

  for (const name of rest) {
    edit.push([{ name, size: 12 }]);
  }

  for (const name of tail) {
    edit.push([{ name, size: 12 }]);
  }

  return edit;
}

function layoutMatchesHead(config, head, tail) {
  const edit = config?.layouts?.edit;
  if (!Array.isArray(edit) || !edit.length) return false;
  const names = [];
  for (const row of edit) {
    if (!Array.isArray(row)) continue;
    for (const cell of row) {
      if (cell?.name) names.push(cell.name);
    }
  }
  const expected = [...head, ...tail];
  if (names.length < head.length) return false;
  for (let i = 0; i < head.length; i++) {
    if (names[i] !== head[i]) return false;
  }
  return !names.includes("extraSeoHead");
}

function buildConfig({ key, mainField, head, tail }) {
  const metadatas = {
    seo: fieldMeta(
      "SEO",
      "Meta title, description, image, canonical URL, extra head markup, and robots.",
    ),
    customCss: fieldMeta("Custom CSS", "Page-level CSS injected on the live site."),
    metaKeywords: fieldMeta("Meta keywords", "Comma-separated keywords (max 500 characters)."),
    createdAt: fieldMeta("Created"),
    updatedAt: fieldMeta("Updated"),
  };

  for (const name of [...head, ...tail]) {
    if (!metadatas[name]) {
      metadatas[name] = fieldMeta(
        name.charAt(0).toUpperCase() + name.slice(1),
      );
    }
  }

  const listFields = mainField
    ? [mainField, "updatedAt"].filter((f, i, a) => a.indexOf(f) === i)
    : ["updatedAt"];

  return {
    uid: key,
    settings: {
      bulkable: true,
      filterable: true,
      searchable: true,
      pageSize: 10,
      mainField: mainField || "id",
      defaultSortBy: mainField || "updatedAt",
      defaultSortOrder: "ASC",
    },
    metadatas,
    layouts: {
      list: listFields,
      edit: buildEditLayout(head, tail),
    },
  };
}

/**
 * @param {import('@strapi/strapi').Core.Strapi} strapi
 */
async function ensurePageHeadAdminLayouts(strapi) {
  for (const entry of CONTENT_TYPES) {
    let existing = null;
    try {
      existing = await strapi.store.get({
        type: "plugin",
        name: CM_STORE,
        key: entry.key,
      });
    } catch {
      existing = null;
    }

    if (layoutMatchesHead(existing, entry.head, entry.tail)) {
      continue;
    }

    const value = buildConfig(entry);
    await strapi.store.set({
      type: "plugin",
      name: CM_STORE,
      key: entry.key,
      value,
    });
    strapi.log.info(`Content Manager layout updated for ${entry.key} (page-head fields grouped).`);
  }
}

module.exports = { ensurePageHeadAdminLayouts, CONTENT_TYPES };

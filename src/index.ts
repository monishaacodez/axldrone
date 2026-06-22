import type { Core } from "@strapi/strapi";
import { sendContactInquiryEmail } from "./utils/contactInquiryEmail";

/** Public sample MP4s used when optional bootstrap seeds home from `HOME_SEED`. */
const SAMPLE_VIDEO_URLS = {
  heroPrimary:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  heroSecondary:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  story: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
} as const;

const HOME_SEED: any = {
  title: "Home",
  banner: [
    {
      title: "Peregrine",
      description:
        "Sturdy, long-lasting Carbon Fiber Quadcopter Airframe, crafted with precision and passion.",
      backgroundVideoUrl: SAMPLE_VIDEO_URLS.heroPrimary,
      buttons: [
        { text: "Explore Peregrine", link: "#", variant: "secondary" },
        { text: "Buy Now", link: "#", variant: "primary" },
      ],
    },
    {
      title: "F400",
      description: "Second hero slide — verifies Swiper + background video switching.",
      backgroundVideoUrl: SAMPLE_VIDEO_URLS.heroSecondary,
      buttons: [
        { text: "Compare models", link: "#", variant: "secondary" },
        { text: "Contact sales", link: "#", variant: "primary" },
      ],
    },
  ],
  Blocks: [
    {
      __component: "blocks.cta-section",
      title: "Ready for industrial flight?",
      description: "Add a CTA block in Strapi for campaigns; this line is default seed copy.",
      buttons: [
        { text: "Get a quote", link: "#quote", variant: "primary" },
        { text: "Download brochure", link: "#brochure", variant: "secondary" },
      ],
    },
    {
      __component: "blocks.split-reveal-section",
      subHead: "We provide end to end drone solutions for professional and industrial segments.",
      headlineText:
        "axldrone is a leader in industrial drone solutions, {offering purpose-built drones}, Powerfill avionics, and advanced ground control software. Backed by more than a decade of global R&D and project execution experience",
    },
    {
      __component: "blocks.our-drones",
      sectionTitle: "Our Drones",
      drones: [
        {
          title: "Peregrine",
          description: "Precision-crafted platform for endurance and stable industrial operations",
          theme: "dark",
          links: [
            { text: "Learn More", link: "#", variant: "secondary" },
            { text: "Buy Now", link: "/products/peregrine", variant: "primary" },
          ],
        },
        {
          title: "F400",
          description: "Payload-ready drone optimized for rugged terrain missions",
          theme: "dark",
          links: [
            { text: "Learn More", link: "#", variant: "secondary" },
            { text: "Buy Now", link: "/products/f400", variant: "primary" },
          ],
        },
      ],
    },
    {
      __component: "blocks.solutions-section",
      heading: "Solutions",
      description:
        "At AXL Drone, we deliver AI-powered, end-to-end industrial solutions tailored for mission-critical operations.",
      items: [
        {
          title: "Aerial Photography",
          description: "High-quality aerial photography providing clarity, coverage, and actionable visual data",
        },
        {
          title: "Border Patrol & Security",
          description: "Enhance patrol efficiency using advanced drone monitoring and threat detection",
        },
      ],
    },
    {
      __component: "blocks.build-section",
      heading: "Build your Drone",
      description:
        "Transform your vision into flight with industrial-grade systems built for your mission.",
      buttons: [{ text: "Build Your Drone", link: "/build", variant: "primary" }],
      image: null,
    },
    {
      __component: "blocks.drone-components-section",
      heading: "Drone Components",
      description: "Enterprise-grade drone components and UAV parts.",
      buttons: [{ text: "Buy Drone Components", link: "/Buy", variant: "primary" }],
      items: [
        {
          title: "axl everfly 8000 mAh 3S",
          description: "High-quality aerial photography providing clarity, coverage, and actionable visual data",
        },
      ],
    },
    {
      __component: "blocks.software-features-section",
      heading: "Software That Powers Every Flight",
      description:
        "Unified software ecosystem combining Viman app and Aakash platform to optimize drone missions.",
      items: [
        {
          title: "aakash Platform",
          description: "aakash is a powerful, end-to-end drone management platform",
        },
        {
          title: "Viman App",
          description: "axlviman is a powerful mobile application designed to simplify and enhance drone operations.",
        },
      ],
    },
    {
      __component: "blocks.story-section",
      heading: "Success Stories From the Field",
      subHead: "From harsh terrains, axldrone technologies enable reliable global mission success",
      ctaText: "View All Case Studies",
      ctaLink: "#",
      items: [
        {
          tabLabel:
            "{TKM Logistics} made their complex journey efficient through advanced tracking.",
          video: SAMPLE_VIDEO_URLS.story,
        },
      ],
    },
    {
      __component: "blocks.testimonials-section",
      items: [
        {
          quote:
            "Their products are truly world-class and consistently delivered strong operational outcomes.",
          name: "Lt Col Narendra Tripathi (Retd)",
          role: "Co-Founder & CEO / Zenerative Minds",
        },
      ],
    },
    {
      __component: "blocks.partner-logos-section",
      heading: "Don’t Just Take Our Word for It",
      description:
        "See how industry leaders trust our drone solutions to deliver precision and impact worldwide.",
      logos: [
        { alt: "Partner 1" },
        { alt: "Partner 2" },
        { alt: "Partner 3" },
        { alt: "Partner 4" },
      ],
    },
    {
      __component: "blocks.news-section",
      heading: "News & Insights",
      description: "Stay updated with axldrone news, innovations, and product launches.",
      ctaText: "Read All News & Insights",
      ctaLink: "/news",
      items: [
        {
          title: "Our axl Peregrine drone showcased in front of the Honorable President of India",
          desc: "Our drone axl Peregrine was featured prominently during a national-level briefing.",
          link: "#",
        },
        {
          title: "Software update improves fleet telemetry (demo)",
          desc: "Second news card for carousel layout — add thumbnails in Strapi.",
          link: "#news-2",
        },
      ],
    },
    {
      __component: "blocks.faq-section",
      heading: "FAQs",
      description: "Quick answers to common questions about axldrone solutions",
      ctaTitle: "Still have a question?",
      ctaDescription:
        "Talk to our drone experts for free. click below to schedule your consultation",
      ctaButtonText: "Contact Us",
      ctaButtonLink: "/contact",
      items: [
        {
          question: "What industries can benefit from axldrone solutions?",
          answer:
            "Infrastructure, agriculture, mining, energy, and security benefit from automated aerial insights.",
        },
        {
          question: "Where do placeholder images come from?",
          answer: "Upload assets in Strapi Media Library and assign them to Home / Global in the admin.",
        },
      ],
    },
    {
      __component: "blocks.industry-logos-section",
      logos: [
        { alt: "Industry 1" },
        { alt: "Industry 2" },
        { alt: "Industry 3" },
        { alt: "Industry 4" },
      ],
    },
  ],
};

function needsPublicVideoUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  if (url.startsWith("/images/")) return true;
  if (url.startsWith("/") && /\.(mp4|webm|mov)$/i.test(url)) return true;
  return false;
}

/** Fix hero/story slides that still point at missing local MP4 paths after older seeds. */
async function patchLegacyHomeVideos(strapi: Core.Strapi) {
  const row = (await strapi.db.query("api::home.home").findOne({ where: {} })) as any;
  if (!row?.documentId) return;

  const updates: Record<string, unknown> = {};

  if (Array.isArray(row.banner) && row.banner.length) {
    const nextBanner = row.banner.map((slide: any, i: number) => {
      if (!needsPublicVideoUrl(slide?.backgroundVideoUrl)) return slide;
      return {
        ...slide,
        backgroundVideoUrl:
          i % 2 === 0 ? SAMPLE_VIDEO_URLS.heroPrimary : SAMPLE_VIDEO_URLS.heroSecondary,
      };
    });
    const dirty = nextBanner.some(
      (slide: any, i: number) => slide?.backgroundVideoUrl !== row.banner[i]?.backgroundVideoUrl,
    );
    if (dirty) updates.banner = nextBanner;
  }

  const blocks = Array.isArray(row.Blocks) ? row.Blocks : [];
  let anyStoryFix = false;
  const nextBlocks = blocks.map((block: any) => {
    if (block?.__component !== "blocks.story-section" || !Array.isArray(block.items)) return block;
    let storyDirty = false;
    const items = block.items.map((item: any) => {
      if (item?.type !== "video" || !needsPublicVideoUrl(item?.video)) return item;
      storyDirty = true;
      return { ...item, video: SAMPLE_VIDEO_URLS.story };
    });
    if (storyDirty) anyStoryFix = true;
    return storyDirty ? { ...block, items } : block;
  });
  if (anyStoryFix) updates.Blocks = nextBlocks;

  if (Object.keys(updates).length === 0) return;

  await strapi.documents("api::home.home").update({
    documentId: row.documentId,
    data: updates,
    status: "published",
  });
}

async function ensurePublicHomeReadPermission(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });

  if (!publicRole) return;

  const actions = ["api::home.home.find", "api::home.home.findOne"];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });

    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensureHomeSeedData(strapi: Core.Strapi) {
  const existing = await strapi.db.query("api::home.home").findOne({ where: {} });

  if (!existing) {
    await strapi.documents("api::home.home").create({
      data: { ...HOME_SEED },
      status: "published",
    });
    await patchLegacyHomeVideos(strapi);
    return;
  }

  const hasBanner = Array.isArray((existing as any).banner) && (existing as any).banner.length > 0;
  const hasBlocks = Array.isArray((existing as any).Blocks) && (existing as any).Blocks.length > 0;
  const hasOurDrones = Array.isArray((existing as any).Blocks)
    ? (existing as any).Blocks.some((block: any) => block?.__component === "blocks.our-drones")
    : false;

  if (!hasBanner || !hasBlocks || !hasOurDrones) {
    await strapi.documents("api::home.home").update({
      documentId: (existing as any).documentId,
      data: { ...HOME_SEED },
      status: "published",
    });
  }

  await patchLegacyHomeVideos(strapi);
}

async function ensureHomeTitle(strapi: Core.Strapi) {
  const existing = (await strapi.db.query("api::home.home").findOne({ where: {} })) as any;
  if (!existing?.documentId) return;
  if (existing.title && String(existing.title).trim()) return;

  await strapi.documents("api::home.home").update({
    documentId: existing.documentId,
    data: { title: "Home" },
    status: "published",
  });
}

async function ensurePublicSupportReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = ["api::support.support.find"];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensurePublicPageReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = ["api::page.page.find", "api::page.page.findOne"];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensurePublicContentDetailReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = [
    "api::blog-detail.blog-detail.find",
    "api::blog-detail.blog-detail.findOne",
    "api::case-study-detail.case-study-detail.find",
    "api::case-study-detail.case-study-detail.findOne",
    "api::case.case.find",
    "api::blog-listing.blog-listing.find",
    "api::news-detail.news-detail.find",
    "api::news-detail.news-detail.findOne",
    "api::news-listing.news-listing.find",
  ];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensurePublicTeamReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = ["api::team.team.find"];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensurePublicFormSubmissionCreatePermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = [
    "api::contact-inquiry.contact-inquiry.create",
    "api::request-quote-inquiry.request-quote-inquiry.create",
    "api::career-application.career-application.create",
    "api::support-download-inquiry.support-download-inquiry.create",
    "plugin::upload.content-api.upload",
  ];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensurePublicPartnerReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = ["api::partner.partner.find"];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

/** Public GET for content types not covered by other ensure* helpers (About, Product, etc.). */
async function ensurePublicRemainingReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query("plugin::users-permissions.role").findOne({
    where: { type: "public" },
  });
  if (!publicRole?.id) return;

  const actions = [
    "api::global.global.find",
    "api::contact.contact.find",
    "api::career.career.find",
    "api::career-job.career-job.find",
    "api::career-job.career-job.findOne",
    "api::about.about.find",
    "api::about.about.findOne",
    "api::product.product.find",
    "api::product.product.findOne",
    "api::industry.industry.find",
    "api::industry.industry.findOne",
    "api::software.software.find",
    "api::software.software.findOne",
    "api::component-page.component-page.find",
    "api::component-page.component-page.findOne",
    "api::rent-a-drone.rent-a-drone.find",
  ];

  for (const action of actions) {
    const existing = await strapi.query("plugin::users-permissions.permission").findOne({
      where: { role: publicRole.id, action },
    });
    if (!existing) {
      await strapi.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action },
      });
    }
  }
}

async function ensureSoftwareSlugAndAdminLayout(strapi: Core.Strapi) {
  try {
    const path = require("path");
    const scriptPath = path.join(strapi.dirs.app.root, "scripts", "ensure-software-admin-layout");
    const { ensureSoftwareAdminLayoutAndSlugs } = require(scriptPath);
    await ensureSoftwareAdminLayoutAndSlugs(strapi);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    strapi.log.warn(`Software admin layout / slug setup skipped: ${msg}`);
  }
}

async function ensurePageHeadAdminLayouts(strapi: Core.Strapi) {
  try {
    const path = require("path");
    const scriptPath = path.join(strapi.dirs.app.root, "scripts", "ensure-page-head-admin-layout");
    const { ensurePageHeadAdminLayouts } = require(scriptPath);
    await ensurePageHeadAdminLayouts(strapi);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    strapi.log.warn(`Page-head admin layout setup skipped: ${msg}`);
  }
}

async function migrateSeoSlugColumn(strapi: Core.Strapi) {
  try {
    const path = require("path");
    const scriptPath = path.join(strapi.dirs.app.root, "scripts", "migrate-seo-slug-on-boot");
    const { migrateSeoSlugColumnOnBoot } = require(scriptPath);
    await migrateSeoSlugColumnOnBoot(strapi);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    strapi.log.warn(`SEO slug → canonicalURL migration skipped: ${msg}`);
  }
}

async function ensureGlobalMailchimpFromEnv(strapi: Core.Strapi) {
  const url = (process.env.MAILCHIMP_SUBSCRIBE_URL || "").trim();
  if (!url) return;

  try {
    const existing = await strapi.db.query("api::global.global").findOne({ where: {} });
    if (!existing?.documentId) return;

    const current =
      typeof existing.mailchimpSubscribeUrl === "string"
        ? existing.mailchimpSubscribeUrl.trim()
        : "";
    if (current) return;

    await strapi.documents("api::global.global").update({
      documentId: existing.documentId,
      data: { mailchimpSubscribeUrl: url },
    });
    strapi.log.info("Global.mailchimpSubscribeUrl set from MAILCHIMP_SUBSCRIBE_URL");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    strapi.log.warn(`Global Mailchimp URL bootstrap skipped: ${msg}`);
  }
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.customFields.register({
      name: "support-category-key",
      type: "string",
      inputSize: {
        default: 6,
        isResizable: true,
      },
    });

    // Register on the main app so CSV export routes survive plugin loader edge cases.
    const path = require("path");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require(path.join(strapi.dirs.app.root, "src/server/registerFormExportRoutes"))(strapi);

    strapi.documents.use(async (context, next) => {
      const result = await next();

      if (
        context.uid === "api::contact-inquiry.contact-inquiry" &&
        context.action === "create" &&
        result &&
        typeof result === "object"
      ) {
        try {
          await sendContactInquiryEmail(strapi, result as Record<string, unknown>);
        } catch (error) {
          strapi.log.error("Failed to send contact inquiry notification email", error);
        }
      }

      if (
        context.uid === "api::request-quote-inquiry.request-quote-inquiry" &&
        context.action === "create" &&
        result &&
        typeof result === "object"
      ) {
        try {
          await sendContactInquiryEmail(strapi, result as Record<string, unknown>, {
            subjectPrefix: "Request a quote",
          });
        } catch (error) {
          strapi.log.error("Failed to send request quote notification email", error);
        }
      }

      return result;
    });
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await migrateSeoSlugColumn(strapi);
    await ensurePublicHomeReadPermission(strapi);
    await ensurePublicSupportReadPermissions(strapi);
    await ensurePublicPageReadPermissions(strapi);
    await ensurePublicContentDetailReadPermissions(strapi);
    await ensurePublicTeamReadPermissions(strapi);
    await ensurePublicPartnerReadPermissions(strapi);
    await ensurePublicRemainingReadPermissions(strapi);
    await ensurePublicFormSubmissionCreatePermissions(strapi);
    await ensureSoftwareSlugAndAdminLayout(strapi);
    await ensurePageHeadAdminLayouts(strapi);
    await ensureGlobalMailchimpFromEnv(strapi);
    // Home content is not auto-seeded on boot (avoids overwriting CMS). Use:
    // npm run seed:home:static — copy from frontend defaultHomePayload.js + uploads.
    // Optional: AXLDRONE_BOOTSTRAP_HOME_SEED=1 to run ensureHomeSeedData on startup.
    if (process.env.AXLDRONE_BOOTSTRAP_HOME_SEED === "1") {
      await ensureHomeSeedData(strapi);
      await ensureHomeTitle(strapi);
    }
  },
};

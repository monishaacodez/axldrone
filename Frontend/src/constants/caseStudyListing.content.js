/**
 * Case study listing page content (static const).
 *
 * - CASE_STUDY_FEATURED → "Latest Posts" slider
 * - CASE_STUDY_POSTS    → grid (with featured), detail page body
 */

import {
  getAllDetailSlugs,
  getDetailBySlug,
  isValidDetailSlug,
} from "@/components/content-listing/listingUtils";

export const CASE_STUDY_CATEGORIES = [
  { value: "all", label: "All" },
  {
    value: "defense",
    label: "Defense & Law Enforcement",
    tagColor: "#d9e8f5",
  },
  { value: "infrastructure", label: "Infrastructure", tagColor: "#e3eaf5" },
  {
    value: "industrial",
    label: "Industrial Operations",
    tagColor: "#ebe6f2",
  },
];

/** Latest Posts slider — separate from grid listing data. */
export const CASE_STUDY_FEATURED = [
  {
    slug: "infrastructure-inspection-drones",
    title: "Transforming Infrastructure Inspection with Autonomous Drones",
    excerpt:
      "axldrone redefines infrastructure inspection using autonomous drones that deliver faster, safer, and highly accurate data across large-scale.",
    image: "/images/casestudy/slider1.png",
  },
  {
    slug: "defense-border-surveillance",
    title: "axl One View Version 2 has just crossed a 10+ km transmission range",
    excerpt:
      "axl One View Version 2 has just crossed a 10+ km transmission range",
    image: "/images/casestudy/slider2.png",
  },
  {
    slug: "infrastructure-inspection-drones",
    title: "Transforming Infrastructure Inspection with Autonomous Drones",
    excerpt:
      "axldrone redefines infrastructure inspection using autonomous drones that deliver faster, safer, and highly accurate data across large-scale.",
    image: "/images/casestudy/slider1.png",
  },
  {
    slug: "defense-border-surveillance",
    title: "axl One View Version 2 has just crossed a 10+ km transmission range",
    excerpt:
      "axl One View Version 2 has just crossed a 10+ km transmission range",
    image: "/images/casestudy/slider2.png",
  },
];

/** Industry Insights grid + case study detail pages. */
export const CASE_STUDY_POSTS = [
  {
    slug: "infrastructure-inspection-drones",
    title: "Swarm Intelligence & Collaborative Unmanned Drone Systems...",
    excerpt:
      "The Role of Swarm Drone Systems in Maritime Surveillance",
    image: "/images/blog/card1.png",
    date: "December 31, 2024",
    category: "defense",
    tagColor: "#e3eaf5",
    body: [
      {
        type: "section",
        title: "The Challenge",
        subtitle: "Key Problems",
        blocks: [
          {
            type: "list",
            listType: "unordered",
            items: [
              "Manual inspections required significant manpower & time",
              "High-risk environments for ground crews",
              "Inconsistent data quality across sites",
              "Limited visibility across large infrastructure networks",
              "Slow turnaround on maintenance decisions",
            ],
          },
        ],
      },
      {
        type: "section",
        title: "Objectives",
        subtitle: "What the Client Needed",
        blocks: [
          {
            type: "list",
            listType: "unordered",
            items: [
              "Faster inspection cycles",
              "Improved worker safety",
              "High-precision data capture",
              "Real-time insights",
              "Scalable inspection system",
            ],
          },
        ],
      },
      {
        type: "section",
        title: "Solution",
        blocks: [
          {
            type: "table",
            headers: ["Component", "Solution"],
            rows: [
              ["Hardware", "Industrial-grade autonomous drones"],
              ["Software", "Aerial intelligence & analytics platform"],
              ["Operations", "End-to-end deployment & training"],
            ],
          },
        ],
      },
      {
        type: "section",
        title: "Results",
        blocks: [
          {
            type: "table",
            headers: ["Metric", "Before", "After"],
            rows: [
              ["Inspection Time", "5–7 days", "1–2 days"],
              ["Data Accuracy", "Moderate", "High precision"],
              ["Safety Risk", "High", "Minimal"],
              ["Reporting Time", "Weeks", "Within 24–48 hrs"],
            ],
          },
        ],
      },
      // Dummy section — remove when done testing heading styles (h2–h6)
      {
        type: "section",
        title: "Heading levels (demo)",
        titleTag: "h2",
        subtitle: "Section subtitle (h3)",
        subtitleTag: "h3",
        blocks: [
          {
            type: "list",
            title: "Block title (h4)",
            titleTag: "h4",
            subtitle: "Block subtitle (h5)",
            subtitleTag: "h5",
            listType: "unordered",
            items: ["Dummy bullet under h4 + h5"],
          },
          {
            type: "list",
            title: "Deeper block title (h6)",
            titleTag: "h6",
            listType: "unordered",
            items: ["Dummy bullet under h6 only"],
          },
        ],
      },
    ],
    highlightSections: [
      {
        variant: "number",
        items: [
          { value: "70%", label: "Faster Inspections" },
          { value: "99.8%", label: "detection accuracy" },
          { value: "$15K", label: "Cost per inspection" },
        ],
      },
      {
        variant: "text",
        items: [
          { label: "Industry", value: "Energy & Infrastructure" },
          { label: "Use Case", value: "Asset Inspection & Monitoring" },
          {
            label: "Solution",
            value: "Autonomous Drone Inspection Platform",
          },
        ],
      },
    ],
    video: {
      type: "video",
      src: "/images/home/story1.mp4",
      thumbnail: "/images/casestudy/video-layer.png",
      muted: true,
    },
    gallery: {
      images: [
        {
          src: "/images/casestudy/slider1.png",
          alt: "Autonomous drone inspecting power line infrastructure",
        },
        {
          src: "/images/casestudy/grid2.png",
          alt: "Drone flight control and monitoring interface",
        },
        {
          src: "/images/casestudy/grid3.png",
          alt: "Thermal imaging and 3D structural mapping visualization",
        },
        
      ],
    },
    applications: {
      sectionTitle: "Industry Applications",
      items: [
        {
          title: "Power lines",
          subtitle: "Transmission tower & conductor inspections",
          images: ["/images/casestudy/grid1.png"],
        },
        {
          title: "Pipelines",
          subtitle: "Oil & gas infrastructure monitoring",
          images: ["/images/casestudy/grid2.png"],
        },
        {
          title: "Bridges",
          subtitle: "Structural integrity assessments",
          images: ["/images/casestudy/grid3.png"],
        },
        {
          title: "Agriculture",
          subtitle: "Crop health & precision farming",
          images: ["/images/casestudy/grid4.png"],
        },
      ],
    },
    share: {
      title: "Share This Project",
      links: [
        {
          platform: "x",
          href: "https://twitter.com/intent/tweet?url=https://axldrone.com",
        },
        {
          platform: "linkedin",
          href: "https://www.linkedin.com/sharing/share-offsite/?url=https://axldrone.com",
        },
        {
          platform: "facebook",
          href: "https://www.facebook.com/sharer/sharer.php?u=https://axldrone.com",
        },
      ],
    },
    download: {
      title: "Download Casestudy:",
      file: {
        href: "/infrastructure-inspection-case-study.pdf",
        label: "PDF",
        size: "0.19 MB",
        download: "infrastructure-inspection-case-study.pdf",
      },
    },
  },
  {
    slug: "defense-border-surveillance",
    title: "axl One View Version 2 has just crossed a 10+ km transmission range",
    excerpt:
      "axl One View Version 2 has just crossed a 10+ km transmission range",
    image: "/images/blog/card2.png",
    date: "February 8, 2026",
    category: "defense",
    tagColor: "#d9e8f5",
    body: [
      "Live telemetry and AI-assisted tracking reduced response delays for ground teams.",
      "Rugged airframes maintained mission readiness in demanding weather conditions.",
    ],
  },
  {
    slug: "wind-farm-maintenance",
    title: "Wind Farm Maintenance Planning Powered by Drone Analytics",
    excerpt:
      "Thermal and visual surveys enabled proactive turbine maintenance across large arrays.",
    image: "/images/blog/card3.png",
    date: "January 15, 2026",
    category: "industrial",
    tagColor: "#ebe6f2",
    body: [
      "Year-over-year flight comparisons highlighted blade erosion trends early.",
      "Maintenance crews coordinated repairs with higher confidence and less downtime.",
    ],
  },
  {
    slug: "warehouse-inventory-audit",
    title: "Warehouse Inventory Audits with Indoor Autonomous Drones",
    excerpt:
      "SLAM-based indoor flights streamlined cycle counts during peak operational windows.",
    image: "/images/blog/card4.png",
    date: "December 3, 2025",
    category: "industrial",
    tagColor: "#ebe6f2",
    body: [
      "Automated barcode capture reduced manual ladder work and improved count accuracy.",
    ],
  },
  {
    slug: "swarm-intelligence-maritime-surveillance",
    title:
      "Swarm Intelligence & Collaborative Unmanned Drone Systems in Maritime Surveillance",
    excerpt:
      "The role of swarm drone systems in maritime surveillance and coastal security operations.",
    image: "/images/blog/card2.png",
    date: "December 31, 2024",
    category: "defense",
    tagColor: "#d9e8f5",
    body: [
      "Coordinated swarms extend coverage across wide maritime corridors while reducing single-point failures.",
    ],
  },
  {
    slug: "drone-battery-life-extended-missions",
    title: "Optimizing Drone Battery Life for Extended Missions",
    excerpt:
      "The role of swarm drone systems in maritime surveillance and coastal security operations.",
    image: "/images/blog/card3.png",
    date: "December 31, 2024",
    category: "industrial",
    tagColor: "#ebe6f2",
    body: [
      "Power management and payload tuning help teams fly longer sorties with predictable reserve margins.",
    ],
  },
  {
    slug: "gps-update-rates-troubleshooting",
    title:
      "How to Troubleshoot Varied GPS Update Rates in Drones for Reliable Navigation",
    excerpt:
      "The role of swarm drone systems in maritime surveillance and coastal security operations.",
    image: "/images/blog/card1.png",
    date: "December 31, 2024",
    category: "infrastructure",
    tagColor: "#e3eaf5",
    body: [
      "Consistent GNSS telemetry improves mission planning and reduces abort rates in dense urban corridors.",
    ],
  },
];

export const CASE_STUDY_DATA = {
  categories: CASE_STUDY_CATEGORIES,
  listing: {
    sectionTitle: "Industry Insights",
    defaultCategory: "all",
  },
  banner: {
    title: "Case Studies",
    lead:
      "How solutions delivers measurable impact across defense, infrastructure, and industrial operations.",
    image: "/images/blog/listing-banner.png",
    imageAlt: "Industrial drone operation in the field",
  },
  featured: CASE_STUDY_FEATURED,
  slider: {
    sectionTitle: "Latest Posts",
    autoplayDelay: 4000,
  },
  detailUnderContent: {
    image: "/images/about/card2.jpg",
    alt: "AXL Drone platform in the field",
    reverse: false,
    heading: "Explore Industrial Drone Solutions Built for Your Mission",
    highlightText: "Your Mission",
    description:
      "From defense-grade ISR to precision mapping and logistics, AXL Drone delivers an integrated hardware and software stack engineered for demanding real-world operations.",
    actions: [
      {
        type: "border-btn",
        text: "Connect With Us",
        link: "/about",
        variant: "orange-border arrow-btn-blk",
      },
    ],
  },
  posts: CASE_STUDY_POSTS,
};

export const DEFAULT_CASE_STUDY_DATA = CASE_STUDY_DATA;

export function getCaseStudies() {
  return CASE_STUDY_POSTS;
}

export function getCaseStudyBySlug(slug) {
  return getDetailBySlug(slug, CASE_STUDY_DATA, CASE_STUDY_DATA);
}

export function getAllCaseStudySlugs() {
  return getAllDetailSlugs(CASE_STUDY_DATA, CASE_STUDY_DATA);
}

export function isValidCaseStudySlug(slug) {
  return isValidDetailSlug(slug, CASE_STUDY_DATA, CASE_STUDY_DATA);
}

export function getFeaturedCaseStudies() {
  return CASE_STUDY_DATA.featured ?? CASE_STUDY_FEATURED;
}

export function getFilteredCaseStudies(category = "all") {
  if (!category || category === "all") {
    return CASE_STUDY_POSTS;
  }

  return CASE_STUDY_POSTS.filter((item) => item.category === category);
}

export function getCaseStudyCategoryLabel(value) {
  return (
    CASE_STUDY_CATEGORIES.find((item) => item.value === value)?.label ?? value
  );
}

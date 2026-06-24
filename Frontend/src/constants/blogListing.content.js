/**
 * Blog listing page content (static const).
 *
 * - BLOG_FEATURED → "Latest Posts" slider
 * - BLOG_POSTS    → grid (with featured), detail page body
 */

import {
  getAllDetailSlugs,
  getDetailBySlug,
  isValidDetailSlug,
} from "@/components/content-listing/listingUtils";

export const BLOG_CATEGORIES = [
  { value: "all", label: "All" },
  {
    value: "defense",
    label: "Defense & Law Enforcement",
    tagColor: "#d9e8f5",
  },
  { value: "delivery", label: "Delivery", tagColor: "#d1e6d9" },
  { value: "survey", label: "Survey & Mapping", tagColor: "#f5e6d4" },
  { value: "agriculture", label: "Agriculture", tagColor: "#e8f0d6" },
];

/** Latest Posts slider — own copy; not tied to BLOG_POSTS. */
export const BLOG_FEATURED = [
  {
    slug: "geoint-drones-modern-warfare",
    title:
      "GeoInt-Enabled Drones Are Transforming Modern Warfare and Border Security",
    excerpt:
      "Enhance patrol efficiency using advanced drone monitoring and threat detection.",
    image: "/images/casestudy/slide1.png",
  },
  {
    slug: "wind-farm-inspection-drones",
    title:
      "How Autonomous Drones Are Redefining Wind Farm Inspection and Maintenance",
    excerpt:
      "Capture turbine health data faster with repeatable flight paths and thermal analytics.",
    image: "/images/casestudy/slide1.png",
  },
];

/** Industry Insights grid + blog detail pages. */
export const BLOG_POSTS = [
  {
    slug: "geoint-drones-modern-warfare",
    title:
      "GeoInt-Enabled Drones Are Transforming Modern Warfare and Border Security",
    excerpt:
      "Enhance patrol efficiency using advanced drone monitoring and threat detection.",
    image: "/images/blog/card1.png",
    date: "March 12, 2026",
    author: "AXL Drone Editorial",
    category: "defense",
    tagColor: "#d9e8f5",
    authorProfile: {
      sectionTitle: "About The Author",
      name: "Jake Smith",
      role: "UAV Systems Specialist",
      bio: "Specializes in UAV systems, aerial mapping, and drone-driven data solutions. Shares practical insights from real-world deployments and emerging drone tech.",
      image: "/images/blog/card2.png",
      imageAlt: "Jake Smith",
    },
    body: [
      "Geospatial intelligence (GeoInt) combined with autonomous aerial platforms is reshaping how defense and civil agencies monitor borders, critical infrastructure, and high-risk corridors.",
      "Modern ISR drones deliver live sensor fusion, AI-assisted object tracking, and secure data links that keep ground teams informed without delaying response times.",
      "AXL Drone continues to invest in rugged airframes, encrypted telemetry, and mission software that scales from tactical squads to enterprise command centers.",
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
          { label: "Industry", value: "Defense & Law Enforcement" },
          { label: "Use Case", value: "Border Surveillance & ISR" },
          { label: "Solution", value: "GeoInt-Enabled Drone Platform" },
        ],
      },
    ],
    video: {
      sectionTitle: "Project Video",
      type: "youtube",
      thumbnail: "/images/casestudy/video-layer.png",
      url: "https://www.youtube.com/watch?v=z1xyXEY5fy8",
      height: 800,
      muted: true,
    },
    applications: {
      sectionTitle: "Industry Applications",
      items: [
        {
          title: "Power lines",
          subtitle: "Transmission tower & conductor inspections",
          images: ["/images/blog/card1.png"],
        },
        {
          title: "Pipelines",
          subtitle: "Oil & gas infrastructure monitoring",
          images: ["/images/blog/card2.png"],
        },
        {
          title: "Bridges",
          subtitle: "Structural integrity assessments",
          images: ["/images/blog/card3.png"],
        },
        {
          title: "Agriculture",
          subtitle: "Crop health & precision farming",
          images: ["/images/blog/card4.png"],
        },
      ],
    },
  },
  {
    slug: "wind-farm-inspection-drones",
    title:
      "How Autonomous Drones Are Redefining Wind Farm Inspection and Maintenance",
    excerpt:
      "Capture turbine health data faster with repeatable flight paths and thermal analytics.",
    image: "/images/blog/card1.png",
    date: "February 28, 2026",
    author: "AXL Drone Editorial",
    category: "survey",
    tagColor: "#f5e6d4",
    body: [
      "Energy operators are replacing manual climbs with programmed drone surveys that document blade erosion, lightning strikes, and gearbox hotspots in a single sortie.",
      "Consistent flight profiles improve year-over-year comparisons while reducing downtime across large turbine arrays.",
      "Integrated reporting tools help maintenance teams prioritize repairs and coordinate crews before minor defects become costly failures.",
    ],
  },
  {
    slug: "swarm-intelligence-maritime",
    title:
      "Swarm Intelligence & Collaborative Unmanned Drone Systems in Maritime Surveillance",
    excerpt:
      "The role of swarm drone systems in maritime surveillance and coastal security operations.",
    image: "/images/blog/card2.png",
    date: "December 31, 2024",
    author: "AXL Drone Editorial",
    category: "defense",
    tagColor: "#d9e8f5",
    body: [
      "Coordinated swarms of UAVs extend coverage across wide maritime corridors while reducing single-point failures common in legacy patrol models.",
      "Mesh networking and distributed sensing allow teams to track vessels, anomalies, and weather fronts with higher refresh rates.",
      "AXL Drone platforms integrate with command software so operators can task, monitor, and recall assets from a unified dashboard.",
    ],
  },
  {
    slug: "last-mile-delivery-drones",
    title: "Scaling Last-Mile Delivery with Autonomous Aerial Logistics Networks",
    excerpt:
      "How enterprises deploy drone corridors to move goods faster across dense urban zones.",
    image: "/images/blog/card3.png",
    date: "November 18, 2024",
    author: "AXL Drone Editorial",
    category: "delivery",
    tagColor: "#d1e6d9",
    body: [
      "Regulated flight corridors and automated docking stations are enabling repeatable delivery missions for medical, retail, and industrial partners.",
      "Fleet orchestration software balances battery cycles, payload limits, and no-fly updates in real time.",
      "Operators gain audit-ready mission logs for compliance and customer notifications.",
    ],
  },
  {
    slug: "precision-mapping-infrastructure",
    title:
      "Precision Mapping Drones Accelerate Infrastructure Planning and Asset Surveys",
    excerpt:
      "High-resolution aerial data shortens survey timelines for roads, utilities, and smart city projects.",
    image: "/images/blog/card4.png",
    date: "October 5, 2024",
    author: "AXL Drone Editorial",
    category: "survey",
    tagColor: "#f5e6d4",
    body: [
      "Photogrammetry pipelines turn flight data into centimeter-grade models for engineers and planners.",
      "Repeatable capture schedules help teams compare site progress without manual walkthroughs.",
      "Integrated GIS exports keep stakeholders aligned from field capture to design review.",
    ],
  },
  {
    slug: "president-india-peregrine-showcase",
    title:
      "axl Peregrine Showcased During Briefing with the Honorable President of India",
    excerpt:
      "Our industrial UAV platform was featured during a national defense technology briefing.",
    image: "/images/blog/card5.png",
    date: "February 10, 2026",
    author: "AXL Drone Communications",
    category: "defense",
    tagColor: "#d9e8f5",
    body: [
      "The axl Peregrine demonstration highlighted long-endurance flight, modular payloads, and mission-ready ground control workflows built in-house at AXL Drone.",
      "Leadership from defense and industry partners reviewed how indigenous drone ecosystems strengthen supply chains and operational readiness.",
      "We remain committed to designing avionics, airframes, and software as one integrated stack for demanding industrial missions.",
    ],
  },
  {
    slug: "south-asia-industrial-uav-rd",
    title: "Advancing Industrial Drone Technology Across South Asia",
    excerpt:
      "New R&D investments expand testing, manufacturing, and customer support capabilities.",
    image: "/images/blog/card1.png",
    date: "January 22, 2026",
    author: "AXL Drone Editorial",
    category: "agriculture",
    tagColor: "#e8f0d6",
    body: [
      "AXL Drone is expanding research facilities and field teams to accelerate product validation across agriculture, surveillance, and mapping use cases.",
      "Local engineering talent and customer feedback continue to guide hardware iterations and software releases.",
      "Partners across the region benefit from faster deployment, dedicated support, and training programs tailored to regulated airspace operations.",
    ],
  },
  {
    slug: "crop-monitoring-automation",
    title: "Automated Crop Monitoring with Multi-Spectral Drone Payloads",
    excerpt:
      "Growers use aerial analytics to detect stress, irrigation gaps, and pest patterns earlier.",
    image: "/images/blog/card3.png",
    date: "September 14, 2024",
    author: "AXL Drone Editorial",
    category: "agriculture",
    tagColor: "#e8f0d6",
    body: [
      "Multi-spectral sensors highlight vegetation indices that are difficult to spot from ground inspections alone.",
      "Scheduled flights build season-long records for agronomists and farm managers.",
      "Actionable reports integrate with existing farm management tools to reduce manual data entry.",
    ],
  },
  {
    slug: "warehouse-inventory-drones",
    title: "Indoor Drone Systems Streamline Warehouse Inventory Checks",
    excerpt:
      "Autonomous indoor flights reduce downtime during high-volume inventory cycles.",
    image: "/images/blog/card1.png",
    date: "August 2, 2024",
    author: "AXL Drone Editorial",
    category: "delivery",
    tagColor: "#d1e6d9",
    body: [
      "SLAM-based navigation allows drones to operate safely between racks in controlled environments.",
      "Barcode and RFID payloads sync counts directly into WMS platforms.",
      "Operations teams reduce ladder work while improving count accuracy during peak seasons.",
    ],
  },
];

export const BLOG_DATA = {
  categories: BLOG_CATEGORIES,
  banner: {
    title: "Axldrone Blogs",
    lead:
      "Insights, updates, and expert perspectives to help you navigate smarter, safer, and more efficient drone operations.",
    image: "/images/blog/listing-banner.png",
    // image: "/images/blog/listing-banner1.png",
    imageAlt: "AXL Drone flying against a bright sky",
  },
  featured: BLOG_FEATURED,
  slider: {
    sectionTitle: "Latest Posts",
    autoplayDelay: 4000,
  },
  listing: {
    sectionTitle: "Industry Insights",
    defaultCategory: "all",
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
  posts: BLOG_POSTS,
};

export const DEFAULT_BLOG_DATA = BLOG_DATA;

export function getBlogPosts() {
  return BLOG_POSTS;
}

export function getBlogPostBySlug(slug) {
  return getDetailBySlug(slug, BLOG_DATA, BLOG_DATA);
}

export function getAllBlogSlugs() {
  return getAllDetailSlugs(BLOG_DATA, BLOG_DATA);
}

export function isValidBlogSlug(slug) {
  return isValidDetailSlug(slug, BLOG_DATA, BLOG_DATA);
}

export function getFeaturedPosts() {
  return BLOG_DATA.featured ?? BLOG_FEATURED;
}

export function getListingPosts(category = "all") {
  if (!category || category === "all") {
    return BLOG_POSTS;
  }

  return BLOG_POSTS.filter((post) => post.category === category);
}

export function getBlogCategoryLabel(value) {
  return BLOG_CATEGORIES.find((item) => item.value === value)?.label ?? value;
}

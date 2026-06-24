export const SUPPORT_TABS = [
  { id: "drones", label: "Drones" },
  { id: "batteries", label: "Batteries" },
  { id: "electronics", label: "Electronics" },
  { id: "power-systems", label: "Power Systems" },
];

const SUPPORT_DUMMY_PDF = "/documents/dummy.pdf";

const DEFAULT_DOWNLOADS = [
  {
    id: "user-manual",
    title: "User Manual",
    description:
      "Download the complete guide to set up, operate, and maintain your drone safely and efficiently.",
    href: SUPPORT_DUMMY_PDF,
  },
  {
    id: "refund-policy",
    title: "Refund & Return Policy",
    description:
      "Understand our return process, eligibility criteria, and timelines for refunds or replacements.",
    href: SUPPORT_DUMMY_PDF,
  },
  {
    id: "product-registration",
    title: "Product Registration",
    description:
      "Register your products to activate warranty, receive updates, and access dedicated support.",
    href: SUPPORT_DUMMY_PDF,
  },
];

export const SUPPORT_ITEMS_BY_TAB = {
  drones: [
    {
      id: "peregrine",
      title: "axl Peregrine",
      description:
        "Compact drone designed for surveillance and mapping operations",
      detailDescription:
        "axl Peregrine is a high-performance autonomous drone built for surveillance, mapping, and critical operations, combining long flight time, advanced cameras, and robust carbon-fiber construction.",
      backgroundWord: "PEREGRINE",
      image: "/images/support/axl-Peregrine.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
    {
      id: "axl-30",
      title: "axl 30",
      description: "Modular quadcopter frame for hobbyists and developers",
      detailDescription:
        "axl 30 is a modular quadcopter platform designed for developers and enthusiasts who want a flexible frame for custom builds and experimentation.",
      backgroundWord: "AXL 30",
      image: "/images/support/axl-30.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
    {
      id: "axl-30l",
      title: "axl 30L",
      description:
        "Foldable drone kit with motors, ESCs, and propellers included",
      detailDescription:
        "axl 30L is a foldable drone kit that includes motors, ESCs, and propellers, making it easier to deploy and transport in the field.",
      backgroundWord: "AXL 30L",
      image: "/images/support/axl-30l.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
    {
      id: "axl-30xl",
      title: "axl 30XL",
      description:
        "Complete drone system with flight controller and propulsion setup",
      detailDescription:
        "axl 30XL is a complete drone system with flight controller and propulsion setup, ready for advanced operational missions.",
      backgroundWord: "AXL 30XL",
      image: "/images/support/axl-30xl.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
  ],
  batteries: [
    {
      id: "battery-pack-a",
      title: "High-Capacity Battery Pack",
      description: "Long-endurance power module for extended flight missions",
      detailDescription:
        "High-Capacity Battery Pack delivers extended flight endurance for demanding surveillance and mapping missions.",
      backgroundWord: "BATTERY",
      image: "/images/support/axl-30.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
    {
      id: "battery-pack-b",
      title: "Smart Battery Module",
      description: "Integrated BMS with real-time health and charge monitoring",
      detailDescription:
        "Smart Battery Module includes integrated battery management with real-time health and charge monitoring for safer operations.",
      backgroundWord: "BATTERY",
      image: "/images/support/axl-30.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
  ],
  electronics: [
    {
      id: "flight-controller",
      title: "Flight Controller",
      description: "Advanced autopilot electronics for stable, precise control",
      detailDescription:
        "Flight Controller provides advanced autopilot electronics for stable, precise control in complex flight environments.",
      backgroundWord: "FLIGHT",
      image: "/images/support/axl-30l.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
    {
      id: "esc-module",
      title: "ESC Module",
      description: "High-efficiency electronic speed controllers for propulsion",
      detailDescription:
        "ESC Module offers high-efficiency electronic speed controllers optimized for reliable propulsion performance.",
      backgroundWord: "ESC",
      image: "/images/support/axl-30xl.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
  ],
  "power-systems": [
    {
      id: "power-distribution",
      title: "Power Distribution Unit",
      description: "Reliable power routing for avionics and payload systems",
      detailDescription:
        "Power Distribution Unit ensures reliable power routing for avionics and payload systems across your drone platform.",
      backgroundWord: "POWER",
      image: "/images/support/axl-30.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
    {
      id: "charging-station",
      title: "Charging Station",
      description: "Field-ready charging infrastructure for drone fleets",
      detailDescription:
        "Charging Station provides field-ready charging infrastructure designed for drone fleet operations.",
      backgroundWord: "CHARGE",
      image: "/images/support/axl-30.png",
      downloadHref: "#",
      downloads: DEFAULT_DOWNLOADS,
    },
  ],
};

export const SUPPORT_CTA_BANNER = {
  titleLine1: "Ready To Get Started ",
  titleLine2: "With Axldrone",
  description: "Our team is ready to help you. Get in touch with us now!",
  action: {
    type: "border-btn",
    text: "Request a Quote",
    link: "#",
    variant: "orange-border arrow-btn-blk",
    openInNewTab: false,
  },
};

export const SUPPORT_BACK_LINK = {
  href: "/support",
  text: "Back to listing",
};

export function getAllSupportItems() {
  return Object.values(SUPPORT_ITEMS_BY_TAB).flat();
}

/** @param {string} slug */
export function getSupportDetailBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  const normalized = slug.trim().toLowerCase();
  return (
    getAllSupportItems().find(
      (item) => item.id.toLowerCase() === normalized,
    ) ?? null
  );
}

export function getSupportSlugs() {
  return getAllSupportItems().map((item) => ({ slug: item.id }));
}

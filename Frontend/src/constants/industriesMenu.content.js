/** Desktop Industries mega menu — static nav content. */

export const INDUSTRIES_MENU_COLUMNS = [
  [
    { label: "Defence & Law Enforcement", href: "/industry" },
    { label: "Border Patrol & Security", href: "/industry" },
    { label: "Disaster & Rescue Management", href: "/industry" },
    { label: "Search & Rescue Operations", href: "/industry" },
    { label: "Medical & Commercial Delivery", href: "/industry" },
  ],
  [
    { label: "Field Survey", href: "/industry" },
    { label: "Aerial Photography", href: "/industry" },
    { label: "Survey & Mapping", href: "/industry" },
    { label: "Agriculture", href: "/industry" },
  ],
];

export const INDUSTRIES_MENU_CASE_STUDIES = [
  {
    title:
      "Emerging Threats of Drone Feed Hijacking: Strategic Implications for Indian Defence",
    image: "/images/industry/case-study1.png",
    href: "/case-studies/emerging-threats-of-drone-feed-hijacking-strategic-implications-for-indian-defence",
    ctaLabel: "Read Blog",
  },
  {
    title:
      "Transporting a massive Ball Mill unit spanning over 2,200 Kms across road and sea ...",
    image: "/images/industry/case-study2.png",
    href: "/case-studies/transporting-a-massive-ball-mill-unit-spanning-over-2200-kms-across-road-and-sea",
    ctaLabel: "Read Blog",
  },
];

/** Flat list for mobile nav. */
export const INDUSTRIES_MENU_MOBILE_LINKS = INDUSTRIES_MENU_COLUMNS.flat();

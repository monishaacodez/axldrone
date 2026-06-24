import {
  INDUSTRIES_MENU_CASE_STUDIES,
  INDUSTRIES_MENU_COLUMNS,
} from "@/constants/industriesMenu.content";

export const FALLBACK_HEADER_LOGO = "/images/header-logo.svg";

const promoButton = {
  type: "filled-btn",
  text: "Request a Quote",
  link: "#",
  variant: "white-filled",
  firstClass: "open-inquiry-quote",
  openInNewTab: false,
};

export const FALLBACK_HEADER_MENU = [
  {
    id: "menu-home",
    label: "Home",
    url: "/",
    menuType: "simple_link",
    menuKey: "home",
    openInNewTab: false,
    children: [],
  },
  {
    id: "menu-about",
    label: "About",
    url: "#",
    menuType: "dropdown",
    menuKey: "about",
    openInNewTab: false,
    children: [
      { label: "About", url: "/about/overview/", openInNewTab: false },
      { label: "Careers", url: "/career/", openInNewTab: false },
      { label: "Team", url: "/team/", openInNewTab: false },
      { label: "Partners", url: "/partners/", openInNewTab: false },
    ],
  },
  {
    id: "menu-products",
    label: "Products",
    url: "#",
    menuType: "mega_products",
    menuKey: "products",
    openInNewTab: false,
    children: [],
    megaPanel: {
      productTeasers: [
        {
          title: "axl Peregrine",
          subtitle: "Sky's Most Advanced Performer",
          link: "/products/axl-peregrine",
          image: "/images/menu1.jpg",
        },
        {
          title: "F400",
          subtitle: "Quiet Strength. Relentless Performance",
          link: "/products/axl-peregrine",
          image: "/images/menu2.jpg",
        },
        {
          title: "axl 30",
          subtitle: "Designed for Adventurers. Built by You",
          link: "/products/axl-peregrine",
          image: "/images/menu3.jpg",
        },
      ],
      linkColumnsLeft: [
        {
          columnTitle: "Components",
          isLink: false,
          columnTitleUrl: "",
          links: [
            { label: "Carrier Board", url: "/components/carrier-board", openInNewTab: false },
            { label: "Power Distribution Boards", url: "/pdb/pdb-80a/", openInNewTab: false },
            { label: "GPS", url: "/components/gps", openInNewTab: false },
            { label: "Remote Controls", url: "/components/remote-controls", openInNewTab: false },
            { label: "AXL Everfly", url: "/components/remote-controls", openInNewTab: false },
          ],
        },
      ],
      linkColumnsRight: [
        {
          columnTitle: "Software",
          isLink: false,
          columnTitleUrl: "",
          links: [
            { label: "Aakash platform", url: "/software/aakash", openInNewTab: false },
            { label: "Viman app", url: "/software/viman", openInNewTab: false },
          ],
        },
        {
          columnTitle: "Drone Kits",
          isLink: true,
          columnTitleUrl: "/kits",
          links: [],
        },
        {
          columnTitle: "Build Your Drone",
          isLink: true,
          columnTitleUrl: "/kits/build",
          links: [],
        },
        {
          columnTitle: "Rent a Drone",
          isLink: true,
          columnTitleUrl: "/kits/rent",
          links: [],
        },
      ],
      promoImage: "/images/button-bg.png",
      promoButton,
    },
  },
  {
    id: "menu-industries",
    label: "Industries",
    url: "#",
    menuType: "mega_industries",
    menuKey: "industries",
    openInNewTab: false,
    children: [],
    megaPanelIndustries: {
      sectionTitle: "Industries",
      industryColumns: INDUSTRIES_MENU_COLUMNS.map((links, index) => ({
        id: `industries-col-${index}`,
        columnTitle: "",
        isLink: false,
        columnTitleUrl: "",
        links: links.map((item) => ({
          label: item.label,
          url: item.href,
          openInNewTab: false,
        })),
      })),
      caseStudiesTitle: "Case Studies",
      caseStudies: INDUSTRIES_MENU_CASE_STUDIES.map((item, index) => ({
        id: `case-study-${index}`,
        title: item.title,
        link: item.href,
        ctaLabel: item.ctaLabel,
        openInNewTab: false,
        image: item.image,
      })),
      promoImage: "/images/button-bg.png",
      promoButton,
    },
  },
  {
    id: "menu-resources",
    label: "Resources",
    url: "#",
    menuType: "dropdown",
    menuKey: "resources",
    openInNewTab: false,
    children: [
      { label: "Blog", url: "/blog", openInNewTab: false },
      { label: "Case Studies", url: "/case-studies", openInNewTab: false },
      { label: "Support", url: "/support", openInNewTab: false },
    ],
  },
];

export const FALLBACK_HEADER_UTILITY_ACTIONS = [
  {
    type: "border-btn",
    text: "Shop",
    link: "#",
    openInNewTab: false,
  },
  {
    type: "border-btn",
    text: "Connect Us",
    link: "#",
    variant: "orange-border",
    openInNewTab: false,
  },
];

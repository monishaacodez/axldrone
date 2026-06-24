import { partnersVariantHref } from "./partners-variants";

/** Partners page content (static const). */

export const PARTNERS_BANNER = {
  extraClass: "component-mini-banner",
  title: "Partners",
  bannerLead: "Collaborating with industry leaders to advance drone innovation.",
  image: {
    src: "/images/pdb/banner.png",
    alt: "axldrone partners",
  },
  headingId: "partners-hero-heading",
  titleTag: "h1",
};

export const PARTNER_LOGOS = [
  { id: "indiamart", src: "/images/home/logos8.svg", alt: "Indiamart" },
  { id: "vega-drones", src: "/images/home/logos9.svg", alt: "VEGA Drones" },
  { id: "amazon", src: "/images/home/logos10.svg", alt: "Amazon" },
  { id: "beyondsky", src: "/images/home/logos11.svg", alt: "Beyondsky" },
  { id: "uavgarage", src: "/images/home/logos12.svg", alt: "UAV Garage" },
  { id: "aerokart", src: "/images/home/logos13.svg", alt: "Aerokart India" },
  { id: "jex-solutions", src: "/images/home/logos8.svg", alt: "Jex Solutions" },
  { id: "aviation-solutions", src: "/images/home/logos9.svg", alt: "Aviation Solutions" },
  { id: "aero-vision", src: "/images/home/logos10.svg", alt: "Aero Vision" },
  { id: "sky-tech", src: "/images/home/logos11.svg", alt: "Sky Tech" },
  { id: "sky-vision", src: "/images/home/logos12.svg", alt: "Sky Vision" },
  { id: "sky-tech-global", src: "/images/home/logos13.svg", alt: "Sky Tech Global" },
];

export const PARTNERS_SECTIONS = [
  {
    id: "technology-academic",
    label: "Technology & Academic Alliances",
    intro: {
      heading: "axl Orbit",
      desc:
        "axlOrbit-N redefines precision with its advanced Multi-GNSS Tracking and High-Accuracy positioning. Designed for UAVs, Defense, and Surveillance, it provides seamless integration with mission-critical applications.",
      image: {
        // src: "/images/comp/control1.jpg",
        alt: "axl Orbit product",
        width: 285,
        height: 170,
      },
    },
    logos: PARTNER_LOGOS,
  },
  {
    id: "resellers",
    label: "Resellers",
    intro: {
      heading: "axl 30",
      desc:
        "axl30 Drone Kit is a Carbon Fiber FPV Quadcopter Airframe that provides durability and lightweight performance for agile flight.",
      image: {
        src: "/images/partner/intro1.png",
        alt: "axl 30 Drone Kit",
        width: 224,
        height: 104,
      },
    },
    logos: PARTNER_LOGOS,
  },
];

export const PARTNERS_TABS = PARTNERS_SECTIONS.map((section) => ({
  id: section.id,
  label: section.label,
  href: partnersVariantHref(section.id),
}));

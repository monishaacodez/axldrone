/**
 * Default PDB tab content for /pdb/[slug]/ until CMS drives the block.
 * Each variant is a list of normalized blocks (same shape as product page blocks).
 */

export const PDB_USE_CASES = {
  introHeading: "Designed For",
  introDesc:
    "Discover advanced power systems for elite real-world challenges, combining intelligent automation, rugged design, and precise data capture in the field.",
  featured: {
    title: "Electric Skating Board",
    desc:
      "High-discharge PDB routing keeps skateboard drives stable under hard acceleration and braking, with clean accessory rails for telemetry and lighting without crowding the deck.",
    image: "/images/comp/case1.jpg",
  },
  cases: [
    {
      title: "Electric E-Bike",
      desc:
        "Distribute pack current to motor controllers and onboard electronics with low voltage drop, predictable thermal behaviour, and service-friendly harness zones for fleet builds.",
      image: "/images/comp/case2.jpg",
    },
    {
      title: "Rover",
      desc:
        "Ground robotics platforms benefit from consolidated power buses, monitored rails, and rugged layouts that survive vibration, dust, and repeated field swaps.",
      image: "/images/comp/case3.jpg",
    },
  ],
  featuredEnd: {
    title: "Quadcopters & Helicopters",
    desc:
      "From FPV to industrial multi-rotors, axl PDBs balance ESC feeds and accessory power so avionics, payloads, and mission computers stay on reliable rails in demanding airframes.",
    image: "/images/comp/case4.jpg",
  },
};

function introBlock({ subHead, heading, desc, actions, mediaItems }) {
  /** @type {Record<string, unknown>[]} */
  const headingItems = [{ subHead, heading, desc }];
  if (actions?.length) headingItems[0].actions = actions;
  return {
    type: "product.intro-section",
    data: {
      parallax: true,
      headingItems,
      mediaItems: mediaItems || [],
      showButtons: Boolean(actions?.length),
    },
  };
}

function iconBlock(items, variant = "dark") {
  return { type: "product.icon-feature-item", data: { items, variant } };
}

function splitBlock(headlineText, variant = "dark") {
  return {
    type: "product.split-reveal-block",
    data: { headlineText, asTag: "div", showHeading: false, variant },
  };
}

function showcaseBlock({
  watermarkText,
  enable360 = false,
  view360 = null,
  variant = "dark",
}) {
  return {
    type: "product.showcase-section",
    data: {
      watermarkText,
      parallax: true,
      enable360,
      staticImage: "",
      imageAlt: "",
      view360,
      variant,
    },
  };
}

function useCasesBlock() {
  return { type: "product.use-cases-section", data: PDB_USE_CASES };
}

function specsWithBrochureBlock(groups, brochure) {
  return {
    type: "product.specifications-with-download-section",
    data: {
      groups: groups.map((g) => ({
        title: g.title,
        showGroupTitle: true,
        showHeading: false,
        sectionHeading: "",
        rows: g.rows,
      })),
      sectionIntroHeading: "Specifications",
      sectionIntroDesc: "",
      headingBlock: { heading: "Specifications", desc: "", align: "center" },
      brochure,
    },
  };
}

const INTRO_MEDIA = [
  {
    src: "/images/comp/control1.jpg",
    alt: "PDB board overview",
    width: 517,
    height: 382,
  },
  {
    src: "/images/comp/control2.png",
    alt: "PDB connectors detail",
    width: 517,
    height: 382,
  },
];

const ICONS_80A = [
  { title: "150A continuous path", icon: "/images/comp/icon1.png" },
  { title: "Low-profile layout", icon: "/images/comp/icon2.png" },
  { title: "Shielded sensor rails", icon: "/images/comp/icon3.png" },
  { title: "Bolt-down mounting", icon: "/images/comp/icon4.png" },
  { title: "Aux accessory taps", icon: "/images/comp/icon5.png" },
  { title: "Thermal relief", icon: "/images/comp/icon6.png" },
  { title: "Field-swappable fusing", icon: "/images/comp/icon7.png" },
];

function buildVariants() {
  const sharedAfterShowcase = [useCasesBlock()];

  return [
    {
      id: "pdb-80a",
      label: "PDB 80A",
      blocks: [
        introBlock({
          subHead: "Power Distribution Built for Performance",
          heading: "PDB 80A",
          desc:
            "The PDB 80A is designed to simplify your power architecture while delivering rock-solid performance for drones, robotics, rovers, electric cycles, electric skateboards, etc. Engineered for durability and tight builds, it combines robust power distribution with precise telemetry and regulated outputs.",
          actions: [
            {
              type: "border-btn",
              text: "Buy Now",
              link: "#",
              variant: "orange-border arrow-btn-blk",
            },
          ],
          mediaItems: INTRO_MEDIA,
        }),
        iconBlock(ICONS_80A),
        splitBlock(
          "Optimized copper pours and {balanced phase routing} keep smaller quads efficient without sacrificing accessory headroom.",
        ),
        showcaseBlock({ watermarkText: "PDB 80A" }),
        ...sharedAfterShowcase,
        specsWithBrochureBlock(
          [
            {
              title: "Electrical",
              rows: [
                ["Continuous current", "150 A"],
                ["Peak (short)", "200 A"],
                ["Input voltage", "6S–12S (model-dependent)"],
                ["Main outputs", "4× ESC + aux"],
              ],
            },
          ],
          {
            headingId: "pdb-80a-brochure-heading",
            title: "Learn More About PDB 80A?",
            brochureSrc: "/images/comp/book.png",
            brochureAlt: "PDB 80A documentation cover",
            brochurePdfHref: "/documents/pdb-80a-datasheet.pdf",
            brochureDownloadFilename: "pdb-80a-datasheet.pdf",
            downloadButtonText: "Download Brochure",
          },
        ),
      ],
    },
    {
      id: "pdb-400a",
      label: "PDB 400A",
      blocks: [
        introBlock({
          subHead: "High current · stable rails · mission power",
          heading: "PDB 400A",
          desc:
            "Delivering up to 400 A of distributed power for heavy-lift drones, cinema rigs, and industrial platforms. Reinforced copper planes, monitored rails, and service-friendly bolt patterns keep missions flying when payloads and accessories demand uncompromising headroom.",
          mediaItems: INTRO_MEDIA,
        }),
        iconBlock([
          { title: "400 A aggregate path", icon: "/images/comp/icon1.png" },
          { title: "Dual battery inputs", icon: "/images/comp/icon2.png" },
          { title: "Balanced phase layout", icon: "/images/comp/icon3.png" },
          { title: "Service access panels", icon: "/images/comp/icon4.png" },
          { title: "Current sense pads", icon: "/images/comp/icon5.png" },
          { title: "Shielded accessory bus", icon: "/images/comp/icon6.png" },
          { title: "Fleet-grade thermals", icon: "/images/comp/icon7.png" },
        ]),
        splitBlock(
          "Built for {maximum continuous current} with routing that stays cool when every ESC pulls hard at once.",
        ),
        showcaseBlock({
          watermarkText: "PDB400A",
          enable360: true,
          view360: {
            folder: "/images/comp360/",
            filenameX: "view{index}.png",
            amountX: 10,
          },
        }),
        ...sharedAfterShowcase,
        specsWithBrochureBlock(
          [
            {
              title: "Electrical",
              rows: [
                ["Continuous current", "400 A"],
                ["Peak (short)", "480 A"],
                ["Input voltage", "8S–14S stacked"],
                ["Main outputs", "8× ESC + high-current aux"],
              ],
            },
            {
              title: "Physical",
              rows: [
                ["PCB finish", "ENIG heavy copper"],
                ["Mounting", "M4 isolated stacks"],
                ["Operating temp", "−20 °C to +90 °C"],
                ["Mass", "~210 g"],
              ],
            },
          ],
          {
            headingId: "pdb-400a-brochure-heading",
            title: "Learn more about PDB 400A?",
            brochureSrc: "/images/comp/book.png",
            brochureAlt: "PDB 400A brochure cover",
            brochurePdfHref: "/documents/pdb-400a-brochure.pdf",
            brochureDownloadFilename: "pdb-400a-brochure.pdf",
            downloadButtonText: "Download brochure",
          },
        ),
      ],
    },
    {
      id: "pdb-200a",
      label: "PDB 200A",
      blocks: [
        introBlock({
          subHead: "Pro-grade · versatile · field proven",
          heading: "PDB 200A — the workhorse bus",
          desc:
            "A sweet spot for midsize commercial drones: plenty of headroom for gimbals and payloads without the mass of our largest plate. Symmetric routing and redundant taps shorten integration time for integrators shipping at volume.",
          mediaItems: INTRO_MEDIA,
        }),
        iconBlock([
          { title: "200 A continuous class", icon: "/images/comp/icon1.png" },
          { title: "Dual aux 12 V rails", icon: "/images/comp/icon2.png" },
          { title: "CAN/telemetry breakout", icon: "/images/comp/icon3.png" },
          { title: "EMI-conscious stack", icon: "/images/comp/icon4.png" },
          { title: "Tooling-friendly BOM", icon: "/images/comp/icon5.png" },
          { title: "IP-rated option", icon: "/images/comp/icon6.png" },
          { title: "Global spares program", icon: "/images/comp/icon7.png" },
        ]),
        splitBlock(
          "{Symmetric distribution} and labelled accessory zones cut harness time for integrators and field techs alike.",
        ),
        showcaseBlock({
          watermarkText: "PDB200A",
          enable360: true,
          view360: {
            folder: "/images/comp360/",
            filenameX: "view{index}.png",
            amountX: 10,
          },
        }),
        ...sharedAfterShowcase,
        specsWithBrochureBlock(
          [
            {
              title: "Electrical",
              rows: [
                ["Continuous current", "200 A"],
                ["Peak (short)", "260 A"],
                ["Input voltage", "6S–12S"],
                ["Main outputs", "6× ESC + aux"],
              ],
            },
            {
              title: "Physical",
              rows: [
                ["PCB finish", "ENIG"],
                ["Mounting", "M3 / M4 hybrid"],
                ["Operating temp", "−20 °C to +85 °C"],
                ["Mass", "~92 g"],
              ],
            },
          ],
          {
            headingId: "pdb-200a-brochure-heading",
            title: "Get PDB 200A integration pack",
            brochureSrc: "/images/comp/book.png",
            brochureAlt: "PDB 200A documentation",
            brochurePdfHref: "/documents/pdb-200a-integration.pdf",
            brochureDownloadFilename: "pdb-200a-integration.pdf",
            downloadButtonText: "Download integration pack",
          },
        ),
      ],
    },
    {
      id: "pdb-100a",
      label: "PDB 100A",
      blocks: [
        introBlock({
          subHead: "Affordable · upgradable · documented",
          heading: "PDB 100A — start clean",
          desc:
            "Perfect for education, prototypes, and lightweight commercial frames. The PDB 100A introduces axl bus discipline without overbuilding your BOM, with a migration path to higher-current sisters when your program scales.",
          mediaItems: INTRO_MEDIA,
        }),
        iconBlock([
          { title: "100 A class routing", icon: "/images/comp/icon1.png" },
          { title: "Training-friendly labels", icon: "/images/comp/icon2.png" },
          { title: "STEM lab pricing", icon: "/images/comp/icon3.png" },
          { title: "Same mounting grid", icon: "/images/comp/icon4.png" },
          { title: "Open reference design", icon: "/images/comp/icon5.png" },
          { title: "Low MOQ", icon: "/images/comp/icon6.png" },
          { title: "Upgrade advisory", icon: "/images/comp/icon7.png" },
        ]),
        splitBlock(
          "Start with a {documented baseline}, then move up-range without redesigning your whole power story.",
        ),
        showcaseBlock({ watermarkText: "PDB100A" }),
        ...sharedAfterShowcase,
        specsWithBrochureBlock(
          [
            {
              title: "Electrical",
              rows: [
                ["Continuous current", "100 A"],
                ["Peak (short)", "140 A"],
                ["Input voltage", "4S–8S"],
                ["Main outputs", "4× ESC + aux"],
              ],
            },
            {
              title: "Physical",
              rows: [
                ["PCB finish", "ENIG"],
                ["Mounting", "M3 pattern"],
                ["Operating temp", "−10 °C to +75 °C"],
                ["Mass", "~38 g"],
              ],
            },
          ],
          {
            headingId: "pdb-100a-brochure-heading",
            title: "Download PDB 100A starter kit",
            brochureSrc: "/images/comp/book.png",
            brochureAlt: "PDB 100A starter documentation",
            brochurePdfHref: "/documents/pdb-100a-starter.pdf",
            brochureDownloadFilename: "pdb-100a-starter.pdf",
            downloadButtonText: "Download starter kit",
          },
        ),
      ],
    },
  ];
}

export function buildPdbSectionStaticDefaults() {
  return {
    variants: buildVariants(),
  };
}

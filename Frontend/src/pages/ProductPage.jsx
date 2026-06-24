"use client";

import MiniSubBanner from "@/components/component/MiniSubBanner";
import IconFeatures from "@/components/modules/IconFeatures";
import ProductShowcase from "@/components/component/ProductShowcase";
import BoxUseCases from "@/components/modules/BoxUseCases";
import SpecificationsWithDownload from "@/components/component/SpecificationsWithDownload";
import CTABanner from "@/components/modules/CTABanner";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import ProductFeatureSplit from "@/components/product/ProductFeatureSplit";

export default function ProductPage() {
  const industryLogos = [
    { src: "/images/home/logos8.svg", alt: "industry 1" },
    { src: "/images/home/logos9.svg", alt: "industry 2" },
    { src: "/images/home/logos10.svg", alt: "industry 3" },
    { src: "/images/home/logos11.svg", alt: "industry 4" },
    { src: "/images/home/logos12.svg", alt: "industry 5" },
    { src: "/images/home/logos13.svg", alt: "industry 6" },
  ];
  const featureCards = [
    { title: "Carbon Fiber, ABS & Aluminum Built", icon: "/images/product/icon1.png" },
    { title: "Dynamic Flight Diversion Capability", icon: "/images/product/icon2.png" },
    { title: "Real-Time Broadcasting", icon: "/images/product/icon3.png" },
    {
      title: "In-built Thermal Camera",
      icon: "/images/product/icon4.png",
    },
    { title: "Day/Night Vision System", icon: "/images/product/icon5.png" },
    { title: "Compact and Easy to Handle", icon: "/images/product/icon6.png" },
    { title: "Exceptional Project Management", icon: "/images/product/icon7.png" },
  ];
  
  const featuredUseCase = {
    title: "Defence & Law Enforcement",
    desc: "The AXL Peregrine is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.",
    image: "/images/product/case1.jpg",
  };
  
  const boxUseCases = [
    {
      title: "Border Patrol & Security",
      desc: "The AXL Peregrine is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.",
      image: "/images/product/case2.jpg",
    },
    {
      title: "Aerial Photography",
      desc: "The AXL Peregrine is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.",
      image: "/images/product/case3.jpg",
    },
    {
      title: "Search & Rescue Operations",
      desc: "The AXL Peregrine is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.",
      image: "/images/product/case4.jpg",
    },
    {
      title: "Survey & Mapping",
      desc: "The AXL Peregrine is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.",
      image: "/images/product/case5.jpg",
    },
  ];
  
  const specificationGroups = [
    {
      title: "General",
      rows: [
        ["Weight", "5.07 lbs (2300 g)"],
        ["Frame Construction", "Carbon Fibre, ABS & Aluminum"],
        ["Frame Configuration", "Frame Configuration"],
        ["Screen Size", "7 inch"],
      ],
    },
    {
      title: "Performance",
      rows: [
        ["Endurance", "45 minutes"],
        ["Range", "15 Kms"],
        ["Max Cruising Speed", "15 m/s (~54 km/h)"],
        ["Transmission Distance", "15 Kms"],
      ],
    },
    {
      title: "Camera & Video",
      rows: [
        [
          "Onboard Cameras",
          "4K Night Vision Gimbal Camera with 6X Digital Zoom",
        ],
        ["Image Resolution", "720p@30fps, 1080p@30/60fps"],
        [
          "Video/Photo Output Formats",
          "MP4, MOV (MPEG-4 AVC/H.264), JPEG, DNG",
        ],
      ],
    },
    {
      title: "Storage & Connectivity",
      rows: [
        ["Internal Storage", "64 GB (Expandable)"],
        ["Supported SD Cards", "MicroSD Class 10 up to 128GB"],
        ["Control", "axl Radio Controller"],
      ],
    },
    {
      title: "Systems",
      rows: [
        ["Positioning", "GNSS (Global Navigation Satellite System)"],
        [
          "Obstacle Sensors",
          "Optical Flow Sensor / Ground Distance Sensor",
        ],
        ["Power System", "6S Lithium Polymer Battery"],
        ["Propulsion", "BLDC Motor & Nylon Fiber Propeller"],
      ],
    },
  ];

  const productFeatureSplitRows = [
    {
      id: "peregrine-build",
      heading:
        "Robust build featuring carbon fiber, ABS, and aluminum structure",
      body: "Crafted with carbon fiber, ABS, and aluminum, delivering superior strength, lightweight performance, durability, and resilience for demanding environments and precision operations.",
      image: {
        src: "/images/product/case6.jpg",
        alt: "Close-up of drone arm with carbon fiber and motor hardware",
      },
    },
    {
      id: "peregrine-vision",
      heading:
        "Integrated thermal imaging and advanced day/night vision system",
      body: "Integrated thermal imaging and day/night vision system ensures clear visibility, accurate detection, and reliable performance across low light environments.",
      image: {
        src: "/images/product/case7.jpg",
        alt: "Gimbal-mounted dual camera system on the drone",
      },
    },
    {
      id: "peregrine-compact",
      heading:
        "Highly compact design enabling quick handling and deployment",
      body: "Compact, lightweight design ensures effortless handling, quick deployment, and improved maneuverability, enabling operators to perform efficiently in dynamic environments.",
      image: {
        src: "/images/product/case8.jpg",
        alt: "Compact drone underside showing sensors and airframe",
      },
    },
  ];

  const productMiniBanner = {
    extraClass: "product-mini-banner",
    title: "Peregrine",
    bannerLead:
      "Sky’s Most Advanced Performer.",
    image: {
      src: "/images/product/banner.png",
      alt: "",
    },
    actions: [
      {
        type: "border-btn",
        text: "Buy Now",
        link: "#",
        variant: "orange-border arrow-btn-blk",
      },
    ],
    headingId: "peregrine-hero-heading",
    titleTag: "h1",
  };

  return (
    <main className="product-page">
      {/* <section className="product-gradient"> */}
        <MiniSubBanner
          {...productMiniBanner}
        />
        <IconFeatures
          items={featureCards}
          extraClass="dark-icon-features"
        />
      <ProductShowcase
        extraClass="dark-product-showcase"
        watermarkText="PEREGRINE"
        parallax
        splitRevealClassName="splitextcreative dark-split-reveal"
        splitReveal={
          <>
            Elite Carbon Fiber Quadcopter Airframe –{" "}
            <span className="highlight">Precision Crafted</span>{" "}
            for Enduring Performance and Impeccable Flight Stability
          </>
        }
        view360={{
          tabOption: false,
          folder: "/images/product360/",
          filenameX: "view{index}.png",
          amountX: 10,
        }}
      />
      {/* </section> */}

      <ProductFeatureSplit rows={productFeatureSplitRows} />
      <BoxUseCases
        headingBlock={{
          heading: "Designed For BVLOS Operations",
          desc:
            "Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power",
        }}
        featured={featuredUseCase}
        cases={boxUseCases}
      />
      <SpecificationsWithDownload
        specifications={{
          groups: specificationGroups,
          headingBlock: {
            heading: "Specifications",
            desc: "Quadcopter · Carbon Fibre, ABS & Aluminum",
          },
        }}
        brochure={{
          headingId: "peregrine-brochure-heading",
          title: "Learn More About Peregrine?",
          brochureSrc: "/images/product/book.png",
          brochureAlt: "Peregrine Drone brochure cover",
          brochurePdfHref: "/documents/peregrine-brochure.pdf",
          brochureDownloadFilename: "peregrine-brochure.pdf",
          downloadButtonText: "Download Brochure",
        }}
      />
      <CTABanner />

      <LogoSliderHeading
        showHeading={false}
        logos={industryLogos}
        className="industry-slider"
      />
    </main>
  );
}

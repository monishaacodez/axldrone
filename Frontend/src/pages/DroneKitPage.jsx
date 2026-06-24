"use client";

import MiniSubBanner from "@/components/component/MiniSubBanner";
import IconFeatures from "@/components/modules/IconFeatures";
import Multi360View from "@/components/component/Multi360View";
import BoxUseCases from "@/components/modules/BoxUseCases";
import SpecificationsWithDownload from "@/components/component/SpecificationsWithDownload";
import CTABanner from "@/components/modules/CTABanner";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import ProductFeatureSplit from "@/components/product/ProductFeatureSplit";

export default function DroneKitPage() {
  const industryLogos = [
    { src: "/images/home/logos8.svg", alt: "industry 1" },
    { src: "/images/home/logos9.svg", alt: "industry 2" },
    { src: "/images/home/logos10.svg", alt: "industry 3" },
    { src: "/images/home/logos11.svg", alt: "industry 4" },
    { src: "/images/home/logos12.svg", alt: "industry 5" },
    { src: "/images/home/logos13.svg", alt: "industry 6" },
  ];
  const featureCards = [
    { title: "100% Made in India", icon: "/images/drone/icon1.png" },
    { title: "Dynamic Flight Diversion Capability", icon: "/images/drone/icon2.png" },
    { title: "Carbon Fiber Material", icon: "/images/drone/icon3.png" },
    {
      title: "3D Printed Parts",
      icon: "/images/drone/icon4.png",
    },
  ];

  const featuredUseCase = {
    title: "Basic FPV",
    desc: "Experience immersive first-person drone flying with beginner-friendly FPV capabilities, delivering smooth control, real-time visuals, and exciting aerial adventures.",
    image: "/images/drone/case1.jpg",
  };

  const boxUseCases = [
    {
      title: "Surveillance",
      desc: "Built for aerial surveillance applications, the AXL 30 delivers stable flight performance, real-time monitoring, and dependable visibility across environments.",
      image: "/images/drone/case2.jpg",
    },
    {
      title: "Aerial Photography",
      desc: "Capture stunning aerial perspectives with stable flight control, smooth maneuverability, and reliable performance designed for creative photography missions.",
      image: "/images/drone/case3.jpg",
    },

  ];

  const specificationTabs = [
    {
      label: "axl 30",
      image: "/images/drone/spec1.png",
      description: "axl 30 Drone Kit promises an exhilarating journey into the world of drone assembly. Package Includes all essential components for assembly and each component is meticulously designed for optimal performance and longevity. As you embark on this thrilling endeavor, the axl 30 Drone Kit is not just a collection of parts; it is an invitation to defy gravity, to soar beyond limits, and to carve your path through the boundless skies of imagination.",
      groups: [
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
      ],
      showRecommended: true,
      recommended: {
        headingBlock: {
          heading: "Recommended Components",
        },
        groups: [
          {
            rows: [
              ["Payload", "axl OneView"],
              ["Battery", "6S 10000mAh LiPo"],
              ["GPS", "Dual-band GNSS Module"],
              ["PDB", "axl Power Distribution Board"],
              ["Remote Control", "axl Radio Controller"],
            ],
          },
        ],
      },
      brochure: {
        headingId: "axl30-spec-tab-brochure-heading",
        title: "Learn More About axl 30?",
        actions: [
          {
            type: "border-btn",
            text: "Download Brochure",
            link: "/documents/axl30-brochure.pdf",
            variant: "orange-border file-download",
            download: "axl30-brochure.pdf",
          },
          {
            type: "border-btn",
            text: "Download User Manual",
            link: "/documents/axl30-user-manual.pdf",
            variant: "orange-border file-download",
            download: "axl30-user-manual.pdf",
          },
        ],
      },
    },

    {
      label: "axl 30L",
      image: "/images/comp360/view1.png",
      description: "axl 30L Drone Kit features a foldable frame configuration designed for portability and quick deployment without compromising structural integrity. Built for enthusiasts and professionals, it provides the perfect balance between high-end performance and easy transportability.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "5.5 lbs (2500 g)"],
            ["Frame Construction", "Carbon Fibre & Aluminum"],
            ["Frame Configuration", "Foldable"],
            ["Screen Size", "7 inch"],
          ],
        },
      ],
      showRecommended: true,
      recommended: {
        headingBlock: {
          heading: "Recommended Components",
        },
        groups: [
          {
            rows: [
              ["Payload", "axl OneView Lite"],
              ["Battery", "6S 8000mAh LiPo"],
              ["GPS", "Dual-band GNSS Module"],
              ["PDB", "axl Compact PDB"],
              ["Remote Control", "axl Radio Controller"],
            ],
          },
        ],
      },
      brochure: {
        headingId: "axl30l-spec-tab-brochure-heading",
        title: "Learn More About axl 30L?",
        brochureSrc: "/images/drone/spec1.png",
        brochureAlt: "axl 30L foldable kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30L Brochure",
            link: "/documents/axl30-l-brochure.pdf",
            variant: "orange-border file-download",
            download: "axl30-l-brochure.pdf",
          },
          {
            type: "border-btn",
            text: "Download Assembly Guide",
            link: "/documents/axl30-l-assembly-guide.pdf",
            variant: "orange-border file-download",
            download: "axl30-l-assembly-guide.pdf",
          },
        ],
      },
    },

    {
      label: "axl 30XL",
      image: "/images/comp360/view1.png",
      description: "axl 30XL Drone Kit is an industrial-grade quadcopter airframe engineered for heavy-duty payloads and harsh operating environments. Featuring maximum structural strength and advanced propulsion compatibility, it is the ideal choice for developers and enterprise missions.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "6.2 lbs (2800 g)"],
            ["Frame Construction", "Carbon Fibre"],
            ["Frame Configuration", "Industrial"],
            ["Screen Size", "8 inch"],
          ],
        },
      ],
      showRecommended: true,
      recommended: {
        headingBlock: {
          heading: "Recommended Components",
        },
        groups: [
          {
            rows: [
              ["Payload", "Industrial Sensor Pod"],
              ["Battery", "6S 16000mAh LiPo"],
              ["GPS", "RTK GNSS Module"],
              ["PDB", "axl Heavy-Duty PDB"],
              ["Remote Control", "axl Pro Radio Controller"],
            ],
          },
        ],
      },
      brochure: {
        headingId: "axl30xl-spec-tab-brochure-heading",
        title: "Learn More About axl 30XL?",
        brochureSrc: "/images/product/book.png",
        brochureAlt: "axl 30XL industrial kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30XL Datasheet",
            link: "/documents/axl30-xl-datasheet.pdf",
            variant: "orange-border file-download",
            download: "axl30-xl-datasheet.pdf",
          },
        ],
      },
    },
  ];

  const productFeatureSplitRows = [
    {
      id: "DIY-Airframe",
      heading:
        "DIY Airframe - Proudly Made in India",
      body: "Precision-engineered in India, this DIY airframe delivers hands-on assembly experience, durability, performance, and innovation for aspiring drone builders.",
      image: {
        src: "/images/drone/case4.jpg",
        alt: "DIY-Airframe",
      },
    },
    {
      id: "3DPrintedParts",
      heading:
        "3D Printed Parts",
      body: "High-quality 3D printed components ensure lightweight construction, precise fitting, enhanced durability, and seamless assembly for an efficient drone-building experience.",
      image: {
        src: "/images/drone/case5.jpg",
        alt: "3DPrintedParts",
      },
    },
    {
      id: "CarbonFiber",
      heading:
        "Carbon Fiber Material",
      body: "Premium carbon fiber construction provides exceptional strength, lightweight performance, vibration resistance, and durability for stable and reliable drone flights.",
      image: {
        src: "/images/drone/case6.jpg",
        alt: "Carbon Fiber Material",
      },
    },
  ];

  const productMiniBanner = {
    extraClass: "product-mini-banner",
    title: "axl 30",
    bannerLead:
      "Designed for Adventurers. Built by You",
    image: {
      src: "/images/drone/banner1.png",
      // src: "/images/comp/banner.png",
      // width: 919,
      // height: 737,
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
    <main className="dronkit-page">
      {/* <section className="product-gradient"> */}
        <MiniSubBanner
          {...productMiniBanner}
        />
        <IconFeatures
          items={featureCards}
          extraClass="dark-icon-features"
        />
        <Multi360View
          extraClass="dark-product-showcase"
          parallax
          splitRevealClassName="splitextcreative dark-split-reveal"
          splitReveal={
            <>
              Elite Carbon Fiber Quadcopter Airframe –{" "}
              <span className="highlight">Precision Crafted</span>{" "}
              for Enduring Performance and Impeccable Flight Stability
            </>
          }
          tabs={[
            {
              label: "axl 30",
              watermarkText: "axl 30",
              staticImage: "/images/comp360/view1.png",
              splitReveal: (
                <>
                  axl30 Drone Kit is a{" "}
                  <span className="highlight">Carbon Fiber FPV Quadcopter</span>{" "}
                  Airframe that provides durability and lightweight performance for agile flight.
                </>
              ),
            },
            {
              label: "axl 30L",
              watermarkText: "axl 30l",
              staticImage: "/images/comp360/view1.png",
              splitReveal: (
                <>
                  Unleash your creativity and build your own{" "}
                  <span className="highlight">high-performance drone </span>{" "}
                  with the axldrone DIY Kit! Designed for hobbyists, drone enthusiasts, and developers, this lightweight yet durable frame provides the perfect base for assembling a custom drone.
                </>
              ),
            },
            {
              label: "axl 30XL",
              watermarkText: "axl 30xl",
              staticImage: "/images/comp360/view1.png",
              splitReveal: (
                <>
                  Heavy Duty Industrial Quadcopter –{" "}
                  <span className="highlight">Maximum Payload Strength</span>{" "}
                  for Advanced Sensor Integration and Harsh Conditions
                </>
              ),
            },
          ]}
        />
      {/* </section> */}

      <ProductFeatureSplit rows={productFeatureSplitRows} />
      <BoxUseCases
        headingBlock={{
          heading: "Built for Drone Enthusiasts",
          desc:
            "Designed for drone enthusiasts seeking hands-on building experience, advanced learning, reliable performance, and limitless aerial exploration opportunities.",
        }}
        featured={featuredUseCase}
        cases={boxUseCases}
      />
      <SpecificationsWithDownload
        showRecommended
        specifications={{
          tabOption: true,
          headingBlock: {
            heading: "Specifications",
            desc: "Quadcopter · Carbon Fibre, ABS & Aluminum",
          },
          tabs: specificationTabs,
        }}
        brochure={{
          brochureSrc: "/images/product/book.png",
          brochureAlt: "axl drone documentation cover",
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

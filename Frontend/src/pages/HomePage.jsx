"use client";

import React from "react";
import HeroVideo from "@/components/home/HeroVideo";
import ProductGrid from "@/components/home/ProductGrid";
import Solutions from "@/components/home/SolutionsSection";
import DroneComponent from "@/components/home/DroneSection";
import SoftwareFeature from "@/components/home/SoftwareFeatures";
import NewsSection from "@/components/home/NewsSection";
import Faqblock from "@/components/home/FAQAccordion";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import TestimonialSlider from "@/components/home/TestimonialsSection";
import StorySlider from "@/components/home/StoryCarousel";
import BuildComponent from "@/components/home/BuildSection";
import SplitReveal from "@/components/home/SplitReveal";


export default function HomePage() {

  const partnerLogos = [
    { src: "/images/home/logos1.svg", alt: "Partner 1" },
    { src: "/images/home/logos2.svg", alt: "Partner 2" },
    { src: "/images/home/logos3.svg", alt: "Partner 3" },
    { src: "/images/home/logos4.svg", alt: "Partner 4" },
    { src: "/images/home/logos5.svg", alt: "Partner 5" },
    { src: "/images/home/logos6.svg", alt: "Partner 6" },
    { src: "/images/home/logos7.svg", alt: "Partner 7" },
    { src: "/images/home/logos1.svg", alt: "Partner 1" },
    { src: "/images/home/logos2.svg", alt: "Partner 2" },
    { src: "/images/home/logos3.svg", alt: "Partner 3" },
    { src: "/images/home/logos4.svg", alt: "Partner 4" },
    { src: "/images/home/logos5.svg", alt: "Partner 5" },
    { src: "/images/home/logos6.svg", alt: "Partner 6" },
    { src: "/images/home/logos7.svg", alt: "Partner 7" },

  ];

  const industryLogos = [
    { src: "/images/home/logos8.svg", alt: "industry 1" },
    { src: "/images/home/logos9.svg", alt: "industry 2" },
    { src: "/images/home/logos10.svg", alt: "industry 3" },
    { src: "/images/home/logos11.svg", alt: "industry 4" },
    { src: "/images/home/logos12.svg", alt: "industry 5" },
    { src: "/images/home/logos13.svg", alt: "industry 6" },
    
  ];
  const myTestimonials = [
    {
      quote:
        "I am pleased to share my strong endorsement of the drone components supplied by axldrone. Their products are truly world-class and have consistently delivered the desired operational outcomes on the ground across recent projects.",
      name: "Lt Col Narendra Tripathi (Retd)",
      role: "Co-Founder & CEO / Zenerative Minds",
      image: "/images/home/user1.jpg",
    },
    {
      quote: "axldrone has consistently delivered reliable and high-performance drone systems in real-world mission environments. Their engineering quality and operational stability have significantly improved our deployment efficiency across multiple projects.",
      name: "Arjun Nair",
      role: "Operations Lead / SkyTech Solutions",
      image: "/images/home/user2.jpg",
    },
    {
      quote: "Reliable and precise systems for industrial use.",
      name: "Meera Iyer",
      role: "Project Manager / AeroWorks Pvt Ltd",
      image: "/images/home/user3.jpg",
    },
    {
      quote: "The seamless integration and strong engineering behind axldrone products helped us optimize performance and reduce operational downtime. Their support team was also highly responsive throughout the process.",
      name: "Rahul Verma",
      role: "Technical Head / DroneCorp India",
      image: "/images/home/user4.jpg",
    },
    {
      quote: "Consistent results across deployments.",
      name: "Karthik Reddy",
      role: "CTO / AeroDynamics Pvt Ltd",
      image: "/images/home/user5.jpg",
    },
    {
      quote: "axldrone offers scalable and efficient drone solutions that align perfectly with modern operational requirements. Their technology enabled us to enhance productivity and maintain reliability across projects.",
      name: "Priya Nair",
      role: "Program Manager / SkyGrid Systems",
      image: "/images/home/user6.jpg",
    },
    {
      quote: "From performance to support, axldrone exceeded expectations in every area. Their systems are robust, future-ready, and designed to deliver consistent outcomes in demanding environments.",
      name: "Vikram Singh",
      role: "Lead Engineer / Falcon Robotics",
      image: "/images/home/user7.jpg",
    },

  ];
  /** Mirrors Strapi `blocks.story-section`: subHead (eyebrow), heading, ctaText, ctaLink */
  const storyHeadingData = [
    {
      subHead:
        "From harsh terrains, axldrone technologies enable reliable global mission success",
      heading: "Success Stories From the Field",
      actions: [
        {
          type: "link",
          text: "View All Case Studies >",
          link: "/about",
          className: "action-link",
        },
      ],
    },
  ];

  const Storyslides = [
    {
      tabLabel:
        "{TKM Logistics} made their complex journey efficient by integration of axldrones' advanced tracking services throughout the project",
      video: "/images/home/story1.mp4",
    },
    {
      tabLabel:
        "{SkyBuild} transformed their large-scale operations efficiently by adopting axldrones precision mapping solutions",
      video: "/images/home/video2.mp4",
    },
    {
      tabLabel:
        "{GeoStruct} improved project visibility significantly by leveraging axldrones’ intelligent monitoring systems throughout the lifecycle",
      video: "/images/home/story1.mp4",
    },
    {
      tabLabel:
        "{InfraCore} streamlined their workflow processes efficiently by implementing axldrones’ real-time aerial analytics",
      video: "/images/home/video2.mp4",
    },
  ];
  return (
    <main>
      <HeroVideo />

      <SplitReveal className="hm-SplitReveal">
        axldrone is a leader in industrial drone solutions,{" "}
        <span className="highlight">offering purpose-built drones</span>, 
        Powerfill avionics, and advanced ground control software. 
        Backed by more than a decade of global R&D and project execution experience
      </SplitReveal>

      <ProductGrid />
      <Solutions />
      <BuildComponent />
      <DroneComponent />
      <SoftwareFeature />
      <StorySlider slides={Storyslides} headingData={storyHeadingData} />

      <TestimonialSlider data={myTestimonials} />
      <LogoSliderHeading
        title="Don’t Just Take Our Word for It"
        desc="See how industry leaders trust our drone solutions to deliver precision, efficiency, and real impact across projects worldwide."
        logos={partnerLogos}
      />

      <NewsSection />

      <Faqblock
          title="FAQs"
          desc="Quick answers to common questions about axldrone solutions"
          ctaTitle="Still have a question?"
          ctaDescription="Talk to our drone experts for free. click below to schedule your consultation"
          ctaButtonText="Contact Us"
          ctaButtonLink="/contact"
          faqs={[
            {
              question: "What industries can benefit from axldrone solutions?",
              answer:
                "axldrone solutions serve industries such as infrastructure, agriculture, mining, energy, and security. Our drones enable advanced aerial data collection, automation, and real-time insights for efficient operations.",
            },
            {
              question: "What makes axldrone different from other drone companies?",
              answer:
                "axldrone provides end-to-end solutions combining high-performance drones, intelligent software, and analytics. Our focus on industrial use cases and customization sets us apart from generic drone providers.",
            },
            {
              question: "Does axldrone provide autonomous drone operations?",
              answer:
                "Yes, axldrone offers fully autonomous drone systems with AI-powered navigation, mission planning, and automated data capture for complex industrial environments.",
            },
            {
              question: "What software platforms are included with axldrone solutions?",
              answer:
                "Our ecosystem includes mission planning tools, fleet management systems, and advanced analytics dashboards that provide actionable insights from collected aerial data.",
            },
            {
              question: "Can axldrone solutions be customized for specific projects?",
              answer:
                "Absolutely. We design and configure drone systems based on project-specific requirements, including payload customization, flight parameters, and data processing workflows.",
            },
            {
              question: "How does axldrone ensure data accuracy and reliability?",
              answer:
                "We use high-precision sensors, advanced calibration techniques, and AI-based validation processes to ensure accurate, reliable, and consistent data outputs across all missions.",
            },
          ]}
      />
      <LogoSliderHeading
        showHeading={false}
        logos={industryLogos}
        className="industry-slider"
      />
    </main>
  );
}
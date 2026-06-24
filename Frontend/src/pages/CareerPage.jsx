import React from 'react';
import CareerBanner from '@/components/career/CareerBanner';
import SplitReveal from "@/components/home/SplitReveal";
import CareerIntro from "@/components/career/CareerIntro";
import OpenPositions from "@/components/career/OpenPositions";
import CTABanner from "@/components/modules/CTABanner";

export default function CareerPage() {
    const bannerData = {
        title: "Shape the Future of Flight",
        imageSrc: "/images/career/about-career.png",
        desc: "Join us in building intelligent drone systems that solve real-world challenges. At Axldrone, you’ll work on cutting-edge technology, take ownership of meaningful projects, and collaborate with a team driven to push boundaries every day.",
        ctaText: "View current openings",
        ctaLink: "#"
    };
    const introData = {
        eyebrow: "LIFE @AXLDRONE",
        title: "Take ownership, learn continuously, and build technology that works in the real world.",
        body: `At Axldrone, you’ll take ownership of meaningful work and collaborate with driven teams to solve real-world challenges across hardware, software, and intelligence. You’ll learn by building—testing ideas, refining systems, and creating technology that operates beyond screens and into the field. It’s a fast-paced, hands-on environment where curiosity is encouraged, initiative is valued, and every challenge becomes an opportunity to grow.`,
    };
  return (
    <main>
        <CareerBanner {...bannerData}/>
        <SplitReveal className="career-split-text" showHeading={false}>
            Growth at Axldrone comes from solving real-world challenges <span className="highlight">across hardware, software, and intelligence</span> —where you take ownership, 
            gain hands-on experience, and keep pushing boundaries.
        </SplitReveal>
        <CareerIntro
          {...introData}
          imageEnabled={true}
          imageSrc="/images/career/life-at-axldrone.png"
        />
        <OpenPositions />
        <CTABanner/>
    </main>
  );
}

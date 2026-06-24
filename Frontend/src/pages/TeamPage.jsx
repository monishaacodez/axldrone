import React from "react";
import TeamBanner from "@/components/team/TeamBanner";
import TeamSection from "@/components/team/TeamSection";
import TeamStrip from "@/components/team/TeamStrip";

export default function TeamPage() {
  // TeamBanner uses static content now

  const teamMembers = [
    {
      name: "Lt Cdr Arun Sivapalan (R)",
      role: "President & COO",
      image: "/images/leadership/arun-sivapalan.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Rajeesh Maninchery",
      role: "General Manager",
      image: "/images/leadership/rajeesh-maninchery.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Joseph Pallickaparambil",
      role: "Director, Government Relations",
      image: "/images/leadership/joseph-pallickaparambil.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
  ];
  const TeamStripData = {
    logo: "/images/leadership/logo-axldrone.svg",
    text: "We owe much of our journey to the people who lead it. With experience, vision, and heart, our leadership team inspires, guides, and keeps us moving forward with purpose."
  };
  const teamMembersGrid = [
    {
      name: "Robin Zacharias",
      role: "Director, Finance and Administration",
      image: "/images/leadership/robin-zacharias.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Chandana Banerjee",
      role: "Manager, Online and Partner Sales",
      image: "/images/leadership/chandana-banerjee.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Douglas D'Silva",
      role: "VP, Engineering",
      image: "/images/leadership/douglas-dsilva.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Neeraj Jayaprakash",
      role: "Director, Finance and Administration",
      image: "/images/leadership/neeraj-jayaprakash.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Sanoop Valassery",
      role: "Manager, Online and Partner Sales",
      image: "/images/leadership/sanoop-valassery.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "Sarath M Joy",
      role: "VP, Engineering",
      image: "/images/leadership/sarath-joy.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
    {
      name: "George Kanatt",
      role: "VP, Engineering",
      image: "/images/leadership/george-kanatt.png",
      linkedinUrl: "https://in.linkedin.com/company/axldrone"
    },
  ];

  return (
    <main>
      <TeamBanner />
      <TeamSection members={teamMembers} />
      <TeamStrip logo={TeamStripData.logo} text={TeamStripData.text} />
      <TeamSection members={teamMembersGrid} />
    </main>
  );
}

"use client";

import Headingblock from "@/components/modules/SectionHeader";

export default function MapSectionHeading({ title, description }) {
  if (!title && !description) return null;

  return (
    <Headingblock
      align="center"
      className="global-presence-map__heading"
      headingTag="h2"
      animate={true}
      items={[
        {
          heading: title,
          desc: description,
        },
      ]}
    />
  );
}

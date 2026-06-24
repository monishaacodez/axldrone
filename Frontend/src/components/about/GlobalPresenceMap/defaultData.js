export const DEFAULT_GLOBAL_PRESENCE_DATA = {
  heading: {
    title: "We're Global, And Privileged To Serve You",
    description:
      "With a presence that spans across regions and industries, we bring consistent quality, thoughtful solutions, and dependable support wherever your business takes you.",
  },
  mapImage: "/images/about/map.svg",
  mapAlt: "World map showing AXL Drone office locations",

  locations: [
    {
      id: "usa",
      countryCode: "us",
      label: "United States",
      marker: { top: "50%", left: "30%" },
      popupPosition: { top: "34%", left: "10%" },
      badge: null,
      popup: {
        items: [
          {
            id: "usa-ny",
            title: "New York, United States",
            description: "axl Systems USA",
            mapLink:
              "https://www.google.com/maps/search/?api=1&query=AXL+Drone+New+York",
          },
        ],
      },
    },

    {
      id: "india",
      countryCode: "in",
      label: "India — 3 office locations",
      marker: { top: "65%", left: "70%" },
      popupPosition: { top: "8%", left: "48%" },
      badge: "3",
      popup: {
        items: [
          {
            id: "india-kochi",
            title: "Kochi",
            description: "axldrone Headquarters",
            mapLink:
              "https://www.google.com/maps/search/?api=1&query=AXL+Drone+Kochi+Kerala",
          },
          {
            id: "india-palakkad",
            title: "Palakkad",
            description: "Manufacturing Unit",
            mapLink:
              "https://www.google.com/maps/search/?api=1&query=AXL+Drone+Palakkad+Kerala",
          },
          {
            id: "india-calicut",
            title: "Calicut",
            description: "Global Support Centre",
            mapLink:
              "https://www.google.com/maps/search/?api=1&query=AXL+Drone+Calicut+Kerala",
          },
        ],
      },
    },

    {
      id: "australia",
      countryCode: "au",
      label: "Australia",
      marker: { top: "81%", left: "90%" },
      popupPosition: { top: "52%", left: "66%" },
      badge: null,
      popup: {
        items: [
          {
            id: "australia-mount-kelly",
            title: "Australia Support & Delivery Center",
            description:
              "191 Mt Kelly Drive, Mount Kelly, QLD, Australia",
            mapLink:
              "https://www.google.com/maps/search/?api=1&query=191+Mt+Kelly+Drive+Mount+Kelly+QLD+Australia",
          },
        ],
      },
    },
  ],
};
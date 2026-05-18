export type JourneyMilestone = {
  year: string;
  title: string;
  copy: string;
  accent: string;
};

export const journey: JourneyMilestone[] = [
  {
    year: "1982",
    title: "Started in 1982",
    copy: "Building personal computers for commercial customers.",
    accent: "#2563eb"
  },
  {
    year: "1988",
    title: "Pivoted to building software",
    copy: "Built software to help currency exchanges manage their business, including check cashing, money orders, and daily operations. Installations peaked at around 400 and the business line continues to this day.",
    accent: "#13a87c"
  },
  {
    year: "2013",
    title: "Merged to form The Perfect Processor",
    copy: "Merged with multiple business partners to form The Perfect Processor, also known as TPP, focused on the prepaid card industry as card program manager and card issuing processor. One million cards have been issued since then.",
    accent: "#2563eb"
  },
  {
    year: "2016",
    title: "Created TandP LLC",
    copy: "Created TandP LLC, doing business as Track-N-Pay, to build innovative and unique payment solutions for high-risk industries. At its peak, the platform processed in excess of $10M per month.",
    accent: "#6d28d9"
  },
  {
    year: "2021",
    title: "Created Dub Hub LLC",
    copy: "Created Dub Hub LLC to operate an e-wallet payment solution for the skilled games industry.",
    accent: "#0f9f9a"
  },
  {
    year: "2026",
    title: "A new direction",
    copy: "Continuing the mission to innovate, empower, and deliver payment solutions that drive success and create new possibilities.",
    accent: "#7c3aed"
  }
];

export const journeyYears = journey.map((item) => item.year);

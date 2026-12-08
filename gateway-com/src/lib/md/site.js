// Single source of truth for site identity — used by the markdown
// registry (llms.txt, llms-full.txt, ai.txt, robots.txt, sitemap.xml),
// the prerendered head signals, and the Pages Functions.
// Never hardcode name / URL / description / contact in several places;
// edit here and every generated surface picks it up.
export const SITE = {
  name: "D'Vaughn House",
  url: "https://dvaughnhouse.com",
  description:
    "D'Vaughn House helps people and organizations understand, adopt, and use emerging technologies to solve practical problems through AI strategy, research, education, and creative media. Founder of Glenride.",
  shortDescription:
    "D'Vaughn House | Independent Researcher, Inventor & Founder",
  person: "D'Vaughn House",
  jobTitle: "Independent Researcher, Inventor & Founder",
  location: "Cincinnati, Ohio",
  contactEmail: "dvaughn@dvaughnhouse.com",
  // Public contact form lives at /contact and on the homepage.
  // Official Glenride company description (§6 of the Dec 6, 2026
  // vision & positioning doc) — full text; the About page headline
  // uses the one-sentence short form.
  glenride:
    "Glenride is developing intelligence infrastructure designed to transform fragmented information into structured, persistent, verifiable, and actionable knowledge.\n\nAt the center of this effort is SpinWave, a foundational platform that supports information preservation, retrieval, provenance, verification, and exchange. SpinWave provides the infrastructure for specialized intelligence frameworks and applications while supporting the licensing and distribution of intellectual works.\n\nIts Pearls framework establishes a methodology for collecting, evaluating, structuring, and monitoring information across complex systems. Pearls' first application, ShortageSignal, demonstrates this approach through pharmaceutical supply intelligence.\n\nAdditional capabilities, including Witness and blockchain integration, extend the platform's ability to establish cryptographic attestations, support cross-chain transactions, and facilitate trusted information exchange. Its existing licensing workflow supports conventional payments, document delivery, and contributor rewards, with cross-chain Stanza rewards demonstrated on testnet.\n\nGlenride's long-term vision is to build infrastructure for a more accessible and interconnected knowledge economy, where valuable information can be preserved, independently verified, discovered, licensed, and exchanged, creating opportunities for both individuals and institutions to benefit from the knowledge they produce and use.",
  sameAs: ["https://www.linkedin.com/in/dvaughnhouse"],
  // Last content update shown in the site footer.
  contentUpdated: "2026-12-08",
};

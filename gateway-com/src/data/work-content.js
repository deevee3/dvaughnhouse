// Shared portfolio content for the HTML pages and markdown registry.
// Copy rules for this file: no em dashes, no semicolons, no invented
// traction or capability claims. Statuses reflect verified live checks
// and the locked Glenride architecture.

export const CONTACT_TOPICS = [
  { value: "ai-operations", label: "AI Operations" },
  { value: "research-information-systems", label: "Research and Information Systems" },
  { value: "product-development", label: "Product Development" },
  { value: "consulting", label: "Consulting" },
  { value: "strategic-partnerships", label: "Strategic Partnerships" },
  { value: "employment", label: "Employment and Professional Opportunities" },
  { value: "other", label: "Other" },
];

export const CAPABILITIES = [
  {
    title: "Research Operations",
    body: "Understanding regulated environments, research workflows, documentation, data management, and operational requirements.",
  },
  {
    title: "AI Operations and Implementation",
    body: "Designing AI-assisted workflows, agent-supported processes, and practical automation systems with appropriate Human oversight.",
  },
  {
    title: "Information Architecture",
    body: "Organizing fragmented information into structured, accessible, and maintainable systems.",
  },
  {
    title: "Data Integrity and Verification",
    body: "Designing processes that make information traceable, evidence-based, and easier to independently examine.",
  },
  {
    title: "Product and Systems Development",
    body: "Translating real operational problems into working applications, technical workflows, and usable products.",
  },
  {
    title: "Technical Program and Product Operations",
    body: "Connecting organizational objectives, technical execution, stakeholders, and operational requirements.",
  },
];

export const GLENRIDE_LAYERS = [
  {
    name: "SpinWave",
    role: "Database and foundational knowledge infrastructure.",
    href: "https://spinwave.tech",
    linkLabel: "Explore SpinWave",
  },
  {
    name: "Pearls",
    role: "Data framework used to organize, interpret, and maintain intelligence.",
    href: "https://pearls.glenride.com",
    linkLabel: "Explore Pearls",
  },
  {
    name: "ShortageSignal",
    role: "First application. Pharmaceutical shortage intelligence built from public information.",
    href: "https://glenride.com",
    linkLabel: "Explore ShortageSignal through Glenride",
  },
  {
    name: "Witness",
    role: "Secure data attestation layer supporting evidence and examination of records and activities.",
    href: "https://glenride.com/research/attestations",
    linkLabel: "Explore Witness attestations",
  },
];

export const CASE_STUDIES = [
  {
    slug: "pharmaceutical-intelligence",
    category: "Pharmaceutical Intelligence",
    title: "Pearls: ShortageSignal",
    pageTitle: "Building Pharmaceutical Intelligence From Fragmented Public Information",
    status: "In development",
    summary:
      "A pharmaceutical shortage intelligence application built around structured public information, source attribution, historical comparison, and Human-reviewed research.",
    intro:
      "Drug shortage information is distributed across multiple public sources, formats, and reporting systems. Understanding what has changed requires more than finding a record. It requires organizing the evidence, preserving its source, comparing changes over time, and identifying what can and cannot be established.",
    capabilities: [
      "Research automation",
      "Public-source information retrieval",
      "Data structuring",
      "Evidence management",
      "Change detection",
      "Research operations",
      "Human quality control",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Public shortage information can be difficult to interpret when records are fragmented, inconsistently presented, or updated independently. A reader needs to know the source, the reporting period, and whether a change is new or a restatement.",
      },
      {
        heading: "The approach",
        body: "ShortageSignal uses a structured research process to retrieve and organize public information, maintain source attribution, and support comparison across reporting periods. The weekly briefing work draws on public FDA and ASHP reporting.",
      },
      {
        heading: "The system",
        body: "Glenride is the business. SpinWave is the database and foundational knowledge infrastructure. Pearls is the data framework. ShortageSignal is the first application, focused on pharmaceutical shortage intelligence. Witness is the secure data attestation layer. Blockchain anchoring and the public registry support examination of attested records. These are distinct components of one broader information infrastructure initiative, not four unrelated businesses.",
      },
      {
        heading: "The Human role",
        body: "AI can assist with retrieval, organization, comparison, and drafting. Human review remains responsible for interpreting evidence, examining uncertainty, and approving published conclusions. The machine proposes. The Human decides.",
      },
      {
        heading: "What exists today",
        body: "Pearls has a public site. ShortageSignal briefing work is produced from public FDA and ASHP data. The application remains in development. This page does not claim user counts, coverage totals, time savings, or accuracy percentages.",
      },
      {
        heading: "Verification",
        body: "Source attribution stays with the record. Attestation can support examination of a record and its history. Attestation does not by itself prove the truth of every statement contained in a record.",
      },
      {
        heading: "Lessons learned",
        body: "Fragmented public data becomes useful only when source, timing, and uncertainty stay visible. Structure has to preserve those details instead of flattening them away.",
      },
    ],
    links: [
      { label: "Explore Pearls", href: "https://pearls.glenride.com" },
      { label: "Explore Glenride", href: "https://glenride.com" },
      { label: "Explore Witness attestations", href: "https://glenride.com/research/attestations" },
    ],
  },
  {
    slug: "spinwave",
    category: "Knowledge Infrastructure",
    title: "SpinWave",
    pageTitle: "Building the Database for Structured Knowledge",
    status: "In development",
    summary:
      "The database and foundational knowledge infrastructure for preserving, organizing, and managing research and information.",
    intro:
      "Useful knowledge is often scattered across documents, databases, publications, and disconnected systems. SpinWave is the database layer intended to preserve that information in a structured form that can be retrieved, examined, and built upon.",
    capabilities: [
      "Information architecture",
      "Database design",
      "Knowledge management",
      "Research preservation",
      "Data provenance",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Knowledge loses value when its source, version, and context are separated from the record. Scattered files and disconnected systems make it difficult to know what exists, where it came from, and how it changed.",
      },
      {
        heading: "The role of SpinWave",
        body: "SpinWave is the database and foundational knowledge infrastructure. It supports the preservation, organization, retrieval, and management of research and information within the Glenride architecture.",
      },
      {
        heading: "The distinction",
        body: "SpinWave stores and organizes records. It is not the attestation layer. Pearls is the data framework, Pearls: ShortageSignal is the first application, and Witness records attestations about records and activities.",
      },
      {
        heading: "The Human role",
        body: "Human judgment decides what should be recorded, how it should be organized, and what conclusions a record can support. The database preserves the material for examination.",
      },
      {
        heading: "What exists today",
        body: "SpinWave has a public site and remains in development. This page does not claim user counts, coverage totals, or completed commercial deployment.",
      },
      {
        heading: "Lessons learned",
        body: "Provenance has to be designed into the record at creation. Reconstructing it later from scattered files and memory is unreliable.",
      },
    ],
    links: [
      { label: "Explore SpinWave", href: "https://spinwave.tech" },
      { label: "Explore Glenride", href: "https://glenride.com" },
    ],
  },
  {
    slug: "witness",
    category: "Data Attestation",
    title: "Witness",
    pageTitle: "Building a Secure Data Attestation Layer",
    status: "In development",
    summary:
      "The secure data attestation layer for recording claims about records and activities so they can be examined later.",
    intro:
      "Storage alone does not answer who recorded something, when it changed, or what evidence supports it. Witness is the attestation layer intended to record those claims in a form that can be checked against the underlying record.",
    capabilities: [
      "Data attestation",
      "Evidence management",
      "Record provenance",
      "Blockchain anchoring",
      "Public registry design",
    ],
    sections: [
      {
        heading: "The problem",
        body: "A record can be preserved without preserving a clear account of who made a claim about it, when that claim was made, or what evidence was available at the time.",
      },
      {
        heading: "The role of Witness",
        body: "Witness is the secure data attestation layer. It supports the ability to establish and examine evidence associated with records and activities. Blockchain anchoring and the public registry are part of the full Glenride architecture.",
      },
      {
        heading: "The distinction",
        body: "Attestation records a claim about a record or activity so that claim can be examined later. Witness is not the database. SpinWave stores and organizes the records, while Pearls provides the data framework.",
      },
      {
        heading: "The Human role",
        body: "Human judgment decides what evidence is sufficient and what conclusions an attested record can support. Attestation does not replace review.",
      },
      {
        heading: "What exists today",
        body: "Witness attestation pages are public through Glenride. This page does not claim that attestation proves the truth of every underlying statement.",
      },
      {
        heading: "Lessons learned",
        body: "A useful attestation has to stay connected to the exact record, timing, and evidence it describes. Separation weakens the claim.",
      },
    ],
    links: [
      { label: "Explore Witness attestations", href: "https://glenride.com/research/attestations" },
      { label: "Explore Glenride", href: "https://glenride.com" },
    ],
  },
  {
    slug: "ai-operations",
    category: "AI Operations",
    title: "ThinkTank OS",
    pageTitle: "Exploring Human and AI Collaboration Through Systems Design",
    status: "In development",
    summary:
      "An initiative exploring how AI agents, structured knowledge, and Human decision-making can work together to support independent research and operational execution.",
    intro:
      "AI agents can help retrieve information, organize work, draft material, and execute repeatable tasks. Useful automation requires more than connecting tools. It requires defined responsibilities, structured workflows, quality controls, and clear Human oversight.",
    capabilities: [
      "AI workflow design",
      "Agent orchestration",
      "Knowledge management",
      "Process automation",
      "Human oversight",
      "Systems thinking",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Independent research and operations create more coordination work than one Human should carry manually. Unstructured automation creates a different problem. Work moves faster while accountability becomes harder to trace.",
      },
      {
        heading: "The approach",
        body: "ThinkTank OS explores the operational infrastructure behind an independent, AI-assisted company. It combines agent-supported workflows, research assistance, knowledge organization, tool orchestration, Human review, operational procedures, and accountability records.",
      },
      {
        heading: "The system",
        body: "The internal system is in use for Glenride operations. The commercial version remains a product requirements and research effort. It is not presented here as a live product for outside customers.",
      },
      {
        heading: "The Human role",
        body: "Agents can propose, retrieve, draft, and execute defined steps. Human approval governs consequential decisions, public claims, and changes that carry risk. The machine proposes. The Human decides.",
      },
      {
        heading: "What exists today",
        body: "Internal workflows support research, writing, verification, and operational coordination. Planned commercial functionality is separated from internal use and remains in development and research.",
      },
      {
        heading: "Verification",
        body: "Work products are checked against source records and live systems before they are treated as complete. A generated draft is not treated as verified evidence.",
      },
      {
        heading: "Lessons learned",
        body: "Agent systems need boundaries, records, and review points. Capability without accountability does not become reliable operations.",
      },
    ],
    links: [
      { label: "Explore Glenride", href: "https://glenride.com" },
      { label: "Start a conversation", href: "/contact" },
    ],
  },
  {
    slug: "product-development",
    category: "Product Development",
    title: "D'Quizz",
    pageTitle: "Building Practical Software Products",
    status: "Live",
    summary:
      "A live quiz and survey platform that helps businesses turn interactive experiences into structured responses and potential leads.",
    intro:
      "D'Quizz is a quiz and survey platform designed to help organizations turn interactive experiences into structured responses and potential leads. The product supports custom quizzes, scored outcomes, public links, and lead-generation workflows.",
    capabilities: [
      "Product development",
      "User experience design",
      "Workflow automation",
      "SaaS product thinking",
      "Commercial product implementation",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Businesses often collect interest through static forms that give the visitor little reason to engage. A structured quiz can guide a visitor through relevant questions and return a useful outcome.",
      },
      {
        heading: "The approach",
        body: "D'Quizz turns questions, scoring, and outcomes into a publishable interactive experience. Responses become structured records that a business can review and follow up.",
      },
      {
        heading: "The system",
        body: "The live product supports custom quizzes, scoring, outcomes, public links, and lead-generation workflows. Account and subscription functions are part of the shipped product.",
      },
      {
        heading: "The Human role",
        body: "The business owner defines the questions, outcomes, and follow-up process. The platform structures the interaction and preserves the responses for Human review.",
      },
      {
        heading: "What exists today",
        body: "D'Quizz is live at dquizz.glenride.com. A D'Quizz-powered demonstration quiz, Drug Shortages by the Numbers, is available as an example of the quiz format. That demonstration is not a ShortageSignal product demo.",
      },
      {
        heading: "Verification",
        body: "The product and demonstration links on this page were checked directly. Functionality described here is limited to the live product surface and the established product record.",
      },
      {
        heading: "Lessons learned",
        body: "A practical product needs a complete path from first interaction to a record the owner can act on. The interface is only one part of that path.",
      },
    ],
    links: [
      { label: "Explore D'Quizz", href: "https://dquizz.glenride.com" },
      {
        label: "View the D'Quizz demonstration quiz",
        href: "https://app.dvaughnhouse.com/q/drug-shortage-demo",
      },
      { label: "Explore Glenride", href: "https://glenride.com" },
    ],
  },
];

export const WORK_CATEGORIES = [
  "Pharmaceutical Intelligence",
  "Knowledge Infrastructure",
  "AI Operations",
  "Product Development",
  "Experimental Projects",
];

export const ARCHIVE_PROJECTS = [
  {
    name: "InspireWrite",
    status: "Live",
    line: "A Bible reader and spiritual journal focused on reading and private reflection.",
    href: "https://inspirewrite.online",
  },
  {
    name: "Apply",
    status: "Live",
    line: "A startup job board organized around fresh postings.",
    href: "https://apply.glenride.com",
  },
  {
    name: "Bot HQ",
    status: "Live",
    line: "A public status board for the bots that support the work.",
    href: "https://bots.dvaughnhouse.com/public",
  },
  {
    name: "Dispatch",
    status: "Live",
    line: "Plain-language investigations into drug shortages, supply chains, and related systems.",
    href: "https://blog.dvaughnhouse.com",
  },
  {
    name: "Homelab",
    status: "Live",
    line: "A public journal of home-lab builds.",
    href: "https://homelab.dvaughnhouse.com",
  },
  {
    name: "The Free-Will Machine",
    status: "Live",
    line: "An interactive architecture study of AI machinery that cannot override Humans.",
    href: "https://freewill.dvaughnhouse.com",
  },
  {
    name: "The Glenride Lab Catalog",
    status: "Live",
    line: "An extension of The Glenride Lab: a public directory of Glenride work with search and filters.",
    href: "https://catalog.glenride.com",
  },
  {
    name: "Tress Column",
    status: "In development",
    line: "A fair-launch platform with a live landing page while the exchange remains in build.",
    href: "https://tc.dvaughnhouse.com",
  },
  {
    name: "Landing Page Synthesizer",
    status: "Live",
    line: "A tool that returns a page design language as tokens and a starter page.",
    href: "https://rea.dvaughnhouse.com",
  },
  {
    name: "Skills Directory",
    status: "Live",
    line: "A searchable directory of skills in the harness, grouped for review.",
    href: "https://skills.dvaughnhouse.com",
  },
  {
    name: "The Den",
    status: "In development",
    line: "A store surface for guides, tools, digests, and briefings.",
    href: "https://den.dvaughnhouse.com",
  },
];

export const INSIGHT_CATEGORIES = [
  "AI and Operations",
  "Research and Information Infrastructure",
  "Data Integrity and Verification",
  "Clinical Research and Healthcare Technology",
  "Independent Building and Product Development",
];

export const INSIGHT_ENTRIES = [
  {
    title: "Thoughts: proof, not promises",
    category: "Data Integrity and Verification",
    body: "The existing Thoughts page collects the operating principle, research areas, cited figures, and links to Dispatch and Bot HQ.",
    href: "/thoughts",
    cta: "Read Thoughts",
    featured: true,
  },
  {
    title: "Dispatch",
    category: "Clinical Research and Healthcare Technology",
    body: "Plain-language investigations into drug shortages, supply chains, and related systems.",
    href: "https://blog.dvaughnhouse.com",
    cta: "Read Dispatch",
    featured: true,
  },
  {
    title: "Pharmaceutical intelligence case study",
    category: "Clinical Research and Healthcare Technology",
    body: "How Pearls: ShortageSignal approaches fragmented public shortage information, source attribution, and Human review.",
    href: "/work/pharmaceutical-intelligence",
    cta: "Read the case study",
  },
  {
    title: "SpinWave case study",
    category: "Research and Information Infrastructure",
    body: "How SpinWave serves as the database and foundational knowledge infrastructure.",
    href: "/work/spinwave",
    cta: "Read the case study",
  },
  {
    title: "Witness case study",
    category: "Research and Information Infrastructure",
    body: "How Witness serves as the secure data attestation layer.",
    href: "/work/witness",
    cta: "Read the case study",
  },
  {
    title: "AI operations case study",
    category: "AI and Operations",
    body: "How ThinkTank OS explores agent-supported workflows with defined responsibilities and Human oversight.",
    href: "/work/ai-operations",
    cta: "Read the case study",
  },
  {
    title: "Homelab",
    category: "Independent Building and Product Development",
    body: "A public journal of home-lab builds and independent systems work.",
    href: "https://homelab.dvaughnhouse.com",
    cta: "Read Homelab",
  },
  {
    title: "Product development case study",
    category: "Independent Building and Product Development",
    body: "How D'Quizz turns interactive quizzes into structured responses and potential leads.",
    href: "/work/product-development",
    cta: "Read the case study",
  },
];

export function caseStudyBySlug(slug) {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

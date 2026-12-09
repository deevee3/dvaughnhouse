// Markdown renderer registry — the ONE place that maps public routes
// to markdown renderers. Used by:
//   - scripts/generate-md.mjs (build-time static .md / llms.txt /
//     llms-full.txt / ai.txt / robots.txt / sitemap.xml in dist/)
//   - functions/api/md/[[path]].js (direct /api/md/<path>)
//   - functions/_middleware.js (Accept: text/markdown negotiation)
// Adding a page takes exactly one step: add one entry to ROUTES.
// Everything else (llms.txt, llms-full.txt, the catalog, the coverage
// check) picks it up automatically.
//
// Content rule: every renderer reuses the same data the HTML page
// uses (src/data/projects.js, src/data/site-content.js,
// src/data/thoughts-content.js, src/data/home-content.js). Nothing
// is invented; if the HTML hides it, the markdown doesn't show it.
// Private data (D1 contacts / patrons / testimonials submissions)
// is never rendered here, and no counts from it are ever stated.
import { SITE } from "./site.js";
import { absUrl, mdPage, mdTable, tokenCount } from "./format.js";
import { PROJECTS, PROJECT_CARD_PROJECTS, ROOM_PROJECTS, projectById } from "../../data/projects.js";
import { BIO_PARAS } from "../../data/home-content.js";
import {
  ARCHIVE_PROJECTS,
  CAPABILITIES,
  CASE_STUDIES,
  CONTACT_TOPICS,
  GLENRIDE_LAYERS,
  INSIGHT_CATEGORIES,
  INSIGHT_ENTRIES,
} from "../../data/work-content.js";
import {
  AREAS,
  BENEFITS,
  STAGES,
  STATS,
} from "../../data/thoughts-content.js";
import {
  AUDIT_PAY_URL,
  AUDIT_PRICE,
  DONATION_ADDRESS,
  DONATION_NETWORK,
  FIRST_BUILD_CAP,
  FIRST_BUILD_HOURS,
  FIRST_BUILD_RANGE,
  FIRST_BUILD_RATE,
  FIRST_BUILD_STANDARD_EXAMPLE,
  LEGAL_DOCS,
  PATRON_TIERS,
  PILLARS,
} from "../../data/site-content.js";

const RELATED = {
  home: [
    { label: "Work", href: absUrl("/work") },
    { label: "About", href: absUrl("/about") },
    { label: "Insights", href: absUrl("/insights") },
    { label: "Contact", href: absUrl("/contact") },
    { label: "Glenride", href: "https://glenride.com" },
  ],
  about: [
    { label: "Work", href: absUrl("/work") },
    { label: "Resume", href: absUrl("/resume") },
    { label: "Contact", href: absUrl("/contact") },
    { label: "Glenride", href: "https://glenride.com" },
  ],
  work: [
    { label: "About", href: absUrl("/about") },
    { label: "The Glenride Lab", href: absUrl("/projects/archive") },
    { label: "Glenride", href: "https://glenride.com" },
  ],
  insights: [
    { label: "Thoughts", href: absUrl("/thoughts") },
    { label: "Work", href: absUrl("/work") },
  ],
  contact: [
    { label: "Work", href: absUrl("/work") },
    { label: "Glenride", href: "https://glenride.com" },
  ],
  archive: [
    { label: "Work", href: absUrl("/work") },
    { label: "Projects", href: absUrl("/projects") },
  ],
  resume: [
    { label: "About", href: absUrl("/about") },
    { label: "Work", href: absUrl("/work") },
    { label: "Contact", href: absUrl("/contact") },
  ],
  donate: [
    { label: "Become a patron", href: absUrl("/patron") },
    { label: "Home", href: absUrl("/") },
  ],
  patron: [
    { label: "Support the work", href: absUrl("/donate") },
    { label: "Home", href: absUrl("/") },
  ],
  firstBuild: [
    { label: "Projects", href: absUrl("/projects") },
    { label: "Home", href: absUrl("/") },
  ],
  legal: [{ label: "Home", href: absUrl("/") }],
  thoughts: [
    { label: "Projects", href: absUrl("/projects") },
    { label: "About", href: absUrl("/about") },
  ],
  projects: [
    { label: "Thoughts", href: absUrl("/thoughts") },
    { label: "Home", href: absUrl("/") },
  ],
  testimonials: [
    { label: "The First Build", href: absUrl("/first-build") },
    { label: "Home", href: absUrl("/") },
  ],
  audit: [
    { label: "The First Build", href: absUrl("/first-build") },
    { label: "Home", href: absUrl("/") },
  ],
};

function architectureBody() {
  return [
    "Glenride is the business.",
    "",
    ...GLENRIDE_LAYERS.map((layer) => `- **${layer.name}:** ${layer.role} [${layer.linkLabel}](${layer.href})`),
    "",
    "Witness attestation, blockchain anchoring, and the public registry support examination of records.",
  ].join("\n");
}

function homeBody() {
  const rooms = ROOM_PROJECTS.map(
    (r) =>
      `### ${r.label}\n\n${r.status}\n\n${r.line || ""}\n\n[${r.btn}](${r.href})`,
  ).join("\n\n");
  return [
    "I help people and organizations understand, adopt, and use emerging technologies to solve practical problems.",
    "",
    "Independent Researcher, Inventor & Founder · Cincinnati, Ohio",
    "",
    `[Work with me](${absUrl("/contact")})`,
    "",
    ...BIO_PARAS,
    "",
    "## The work",
    "",
    `Building intelligence infrastructure: SpinWave is the database. Pearls is the data framework. ShortageSignal is the first application, and Witness attests the record. [See the selected work](${absUrl("/work")}).`,
    "",
    rooms,
    "",
    "## Keep building with intention",
    "",
    "The tools keep getting faster at generating. Deciding what deserves to exist, and how it feels, stays Human. If a system of yours needs building or proving, start with one conversation.",
    "",
    `Contact: ${SITE.contactEmail}. The contact form is on the homepage and at ${absUrl("/contact")}; topics include ${CONTACT_TOPICS.map((topic) => topic.label).join(", ")}.`,
    "",
    "Founder of [Glenride](https://glenride.com). Selected work and case studies are at " + absUrl("/work") + ".",
  ].join("\n");
}

function aboutBody() {
  return [
    "Built in regulated environments. Building independently now.",
    "",
    "I am D'Vaughn House, an independent researcher, inventor, and founder of [Glenride](https://glenride.com). I explore complex problems, investigate how systems work, and build practical solutions that make knowledge more useful. My background spans 12 years in pharmaceutical research operations, where data quality, documentation, process integrity, and accountability are essential.",
    "",
    "Glenride is an independent research and invention studio focused on bringing Human intelligence and technology together for the greatest good. This site establishes my credibility. Glenride carries the institutional ambition. The projects demonstrate execution.",
    "",
    "## Professional foundation",
    "",
    "I worked at AstraZeneca and Merck, two of the largest pharmaceutical companies in the world.",
    "",
    "- Clinical Research Assistant, University of Cincinnati Infectious Diseases, May 2013 to May 2022.",
    "- Senior Clinical Research Coordinator, AstraZeneca, June 2022 to October 2023. Built a Real World Evidence source-of-truth Airtable for the AstraZeneca Real World Evidence group of more than 30 epidemiologists. No AI was used on that project.",
    "- Site Management Associate I, Merck, November 2023 to October 2024.",
    "- ICON, June 2022 to October 2024. Clinical research work with embedded teams.",
    "",
    "For most of that time I worked as a coordinator. The principal investigator and research manager ran operations. My research operations responsibility came at Merck.",
    "",
    "## The independent builder",
    "",
    "Glenride gives me an environment to investigate problems, develop products, test ideas, and apply what I have learned across research, operations, and technology.",
    "",
    architectureBody(),
    "",
    "## Working philosophy",
    "",
    "Technology should expand Human capacity. Systems should be understandable. Evidence should be traceable. Responsibility should remain clear. The machine proposes. The Human decides.",
    "",
    "Understand the system. Build your way out.",
    "",
    "## The five pillars",
    "",
    ...PILLARS.map((pillar) => `### ${pillar.title}

${pillar.body}`),
  ].join("\n");
}

function donateBody() {
  return [
    "Fund independent investigation into the systems that touch your health, your work, and your future — and keep the findings public.",
    "",
    "## Plain talk first",
    "",
    "I am not a nonprofit and I do not have tax-exempt status. Nothing you send here is tax-deductible. This is personal support for independent work — not a charitable contribution, not an investment, and not a purchase.",
    "",
    "## Where does my donation go?",
    "",
    "Straight to independent work. Donations fund Glenride's investigations — drug-shortage research, supply-chain analysis, plain-language publishing — plus the infrastructure that keeps everything public to read. They don't buy influence over findings, equity, tokens, or returns. The address is a 1-of-1 Safe on Base, controlled by my own wallet, and every investigation is published whether the conclusions are convenient or not.",
    "",
    "## Sponsor the findings. Never the conclusions.",
    "",
    "- **Evidence nobody bought.** Every investigation is funded by people, not sponsors — so when Glenride publishes on drug shortages, you know the conclusion wasn't purchased.",
    "- **Research that stays public.** Findings go out in plain language for public reading. Your support is what keeps it that way — no paywall, no gatekeeper.",
    "- **Eyes on your own medicine cabinet.** 227 drugs are in shortage in the U.S., as of Q2 2026 (ASHP). Independent investigation into why is a public good you personally benefit from.",
    "",
    "## What it never does",
    "",
    "- It doesn't buy equity, tokens, or a share of anything.",
    "- It doesn't buy influence over the research — findings get published as they are found, whether they are convenient or not.",
    "- It doesn't come with promises about returns. Ever.",
    "",
    "## Where to send it",
    "",
    `${DONATION_NETWORK} address: \`${DONATION_ADDRESS}\``,
    "",
    `${DONATION_NETWORK} network only. Assets sent on any other network may be permanently unrecoverable.`,
    "",
    "## Another way to support",
    "",
    `If you'd rather support the work commercially, reach out through the [contact form](${absUrl("/contact")}).`,
  ].join("\n");
}

function patronBody() {
  const table = mdTable(
    ["Tier", "Price", "Tagline"],
    PATRON_TIERS.map((t) => [t.name, t.price, t.tagline]),
  );
  const tiers = PATRON_TIERS.map(
    (t) =>
      `### ${t.name} — ${t.price}\n\n${t.tagline}\n\n${t.perks.map((p) => `- ${p}`).join("\n")}\n\n${t.cta}`,
  ).join("\n\n");
  return [
    "Independent work needs independent funding. Patrons keep the research free, the videos honest, and the mission pointed at people — not sponsors.",
    "",
    "## At a glance",
    "",
    table,
    "",
    tiers,
    "",
    "## Join as a patron",
    "",
    `Tell me who you are and which tier fits. For paid tiers, I follow up personally within 48 hours to arrange everything — no automated billing, no surprises. The sign-up form is on the [patron page](${absUrl("/patron")}).`,
    "",
    "## Plain talk",
    "",
    "I am not a nonprofit and I do not have tax-exempt status. Patronage is personal support for independent work — not a charitable contribution, not tax-deductible, not an investment, and not a purchase. Paid tiers are arranged personally, by me, after you sign up.",
  ].join("\n");
}

function firstBuildBody() {
  return [
    "Build the capacity before you need it.",
    "",
    "You're the one holding it together. In five days, one real job in your company stops depending on you, and you get a standard you can show a client.",
    "",
    `[Book a fit call](${absUrl("/first-build")}#contact). 20 minutes.`,
    "",
    "## You might recognize this",
    "",
    "Every week, you're the glue between the inbox, the spreadsheet, and the schedule. It works, until the week it doesn't. Growing makes it worse, because every new client adds to what only you can hold.",
    "",
    "An ounce of prevention is worth more than a pound of cure. (Dr. Kaul) You can build the capacity before the break.",
    "",
    "## What happens in your automation week",
    "",
    "- **One job runs without you in the middle of it.** The one that would cost you most if it slipped.",
    "- **You can say yes to more.** A new client or a new hire doesn't mean the job slips.",
    "- **You can show how you work.** A one page standard you can send a prospect before they ask.",
    "",
    "## What you do, and what you risk",
    "",
    "You give about 45 minutes across the week and bring 5 to 10 examples of your best work. That's all.",
    "",
    "If the job isn't a fit on Day 1, you get a full refund before any building starts. If the system doesn't run your real work by Day 5, you don't pay the balance.",
    "",
    "## Who AI workflow automation is for",
    "",
    "You run a real company and act before things break. You want your work to hold up as you grow, and you want clients to see how you operate.",
    "",
    "**Not yet if** you have no examples of good work to build from. We'd fix the process first, and I'll tell you that on the fit call.",
    "",
    "## What's included",
    "",
    "One working system in your tools, your examples and rules written down and yours to keep, a one page standard you can send to clients, a plain English runbook written so someone on your team can follow it, and 14 days of tuning after handoff.",
    "",
    `**${FIRST_BUILD_RANGE}**, at **${FIRST_BUILD_RATE} per hour**. A typical build is about **${FIRST_BUILD_STANDARD_EXAMPLE}**, with a **${FIRST_BUILD_CAP} hard cap**, quoted in writing before you pay anything. Two payments: **$1,312.50 to start**, **$1,312.50 on Day 5**.`,
    "",
    "## Who you'd be working with",
    "",
    "D'Vaughn House brings 12 years in research operations, including work at the University of Cincinnati, AstraZeneca, and Merck, where work had to pass audit the first time. That is the standard your system is built to.",
    "",
    "Built in Cincinnati, Ohio. In person across the Tri-State, remote anywhere.",
    "",
    "## Questions",
    "",
    `**How much does AI workflow automation cost?** The First Build is ${FIRST_BUILD_RANGE} for a one week build, at ${FIRST_BUILD_RATE} per hour. A typical build is about ${FIRST_BUILD_STANDARD_EXAMPLE}, with a ${FIRST_BUILD_CAP} hard cap. You get the fixed quote in writing before you pay anything.`,
    "",
    "**How long does it take?** One week. Five days from fit call to one real job running clean in your tools, plus 14 days of tuning after handoff.",
    "",
    "**Who owns the system?** You do. It is built on your tools, and you keep the runbook, the standard, and your examples and rules written down.",
    "",
    "**What if the fit call says no?** No engagement, no charge. The fit call carries no charge. If the job is not a fit on Day 1, you get a full refund before any building starts.",
    "",
    "## Start with one question",
    "",
    "Which job would cost you the most if it slipped? Tell me, and I'll reply within a day.",
  ].join("\n");
}
function legalBody(doc) {
  return [
    doc.intro,
    "",
    `Last updated (page): ${doc.updated}`,
    "",
    ...doc.sections.map((s) => `## ${s.heading}\n\n${s.body}`),
  ].join("\n");
}

function thoughtsBody() {
  return [
    "You don't need another lecture about AI. You need less busywork, straight facts on drug shortages, and plain talk on where things are headed — from someone who spent twelve years inside the system.",
    "",
    `## The First Build — one week, one constraint, one working agent`,
    "",
    "Most businesses use AI to do the wrong things faster. We don't. We isolate the single bottleneck holding back margin or bandwidth — the repetitive role your team runs the exact same way every day or every week — define the role, and deploy a working AI agent inside your existing stack in five days. You keep the judgment. The agent absorbs the busywork.",
    "",
    `${FIRST_BUILD_RANGE} for a five-day sprint, billed at ${FIRST_BUILD_RATE} per hour. A standard single-role agent takes ${FIRST_BUILD_HOURS} — roughly ${FIRST_BUILD_STANDARD_EXAMPLE} at the standard rate (${FIRST_BUILD_CAP} hard cap). You get a fixed quote in writing before we start — no surprise hours.`,
    "",
    `Start with a fit call on the [First Build page](${absUrl("/first-build")}).`,
    "",
    "## Everything here runs on one principle: proof, not promises",
    "",
    "This site is the professional home for my work in AI Operations and Research Systems. It connects to Glenride, SpinWave, and the wider body of independent work. It's for anyone who wants proof, not promises: plain-language research and AI systems built in the open, verified before asserted.",
    "",
    "## What you get",
    "",
    ...BENEFITS.map((b) => `### ${b.title}\n\n${b.body}`),
    "",
    "## What does an independent AI orchestrator do?",
    "",
    "An independent AI orchestrator designs, runs, and verifies AI systems outside big institutions — choosing the models, wiring the agents, and proving the work happened as claimed. I build on hardware I own, keep human judgment at the top of every system, and publish the receipts. If you want less busywork, straight facts on systems like drug supply chains, and plain talk on the AI shift without a sales pitch, that's what this site is for.",
    "",
    "## The problem, in numbers",
    "",
    "These figures are third-party figures, cited with their sources. They are not Glenride's own data.",
    "",
    mdTable(
      ["Figure", "What it is", "Source"],
      STATS.map((s) => [s.value, s.label, s.source]),
    ),
    "",
    "## Three stages, one loop",
    "",
    "The AI chief-of-staff OS does the work — directed, logged, verified. Glenride attests it — signed proof that it happened as claimed. SpinWave publishes the best of it — a library where knowledge is structured and proven. Every attestation makes the next one stronger.",
    "",
    ...STAGES.map((s) => `### ${s.title} — ${s.sub}\n\n${s.body}`),
    "",
    "In a world where every agent claims and nobody verifies, this is the proof layer. Witnessed by Glenride.",
    "",
    "## What Glenride's working on now",
    "",
    ...AREAS.map((a) => `### ${a.title}\n\n${a.body}`),
    "",
    "All published in plain language.",
    "",
    "## Elsewhere",
    "",
    `- [Dispatch](${projectById("dispatch").href}) — ${projectById("dispatch").line}`,
    `- [Bot HQ](${projectById("bothq").href}) — ${projectById("bothq").line}`,
    `- [The Den](${projectById("den").href}) — Everything for sale lives in one store — the Den. Field guides that get you outside and stronger, trail gear and apparel, plus the wider house's tools, digests, and briefings. One shelf, one checkout, nothing scattered.`,
  ].join("\n");
}

function projectsBody() {
  const cards = PROJECT_CARD_PROJECTS.map(
    (p) =>
      `### ${p.label}\n\n${p.status}\n\n${p.line || ""}\n\n[${p.btn}](${p.href})`,
  ).join("\n\n");
  return [
    `What I'm building: ${PROJECT_CARD_PROJECTS.length} projects, all public work surfaces, each with its status and a one-line description.`,
    "",
    cards,
  ].join("\n");
}

function testimonialsBody() {
  return [
    "If we've worked together — a First Build, a project, a patronage — I'd rather hear it from you than write it myself. Say it in your own words, and tell me where it's allowed to appear.",
    "",
    "Your email is only so I can verify it's really you. It's never published. Submitted testimonials are reviewed before anything is published.",
    "",
    "## Where may this appear?",
    "",
    "You choose where a testimonial may appear, or none — then it stays a private note for review:",
    "",
    "- This website (dvaughnhouse.com)",
    "- Clutch",
    "- GoodFirms",
    "- DesignRush",
    "",
    `The submission form is on the [testimonials page](${absUrl("/testimonials")}). Nothing goes live until it has been reviewed.`,
  ].join("\n");
}

function auditBody() {
  return [
    `The AI Workflow Audit — ${AUDIT_PRICE}, tax included. We pick your most repetitive task, map it end to end, and you leave with the map plus the first automation — and a clear yes or no on whether a full build is worth it.`,
    "",
    "I spend two hours on your most repetitive task: I map how it runs today, and hand you the written map plus the first automation to build. You keep the decision; the machine does the repetition.",
    "",
    "Pay to lock a slot, and we do the two hours next week at a time that works. If it's not a fit, I'll tell you that on a quick call — no charge, no pitch.",
    "",
    `The full version of this is the First Build: build the capacity before you need it, ${FIRST_BUILD_RANGE} for a five-day sprint. This is the two-hour door into it.`,
    "",
    `Claim a slot on the [audit page](${absUrl("/audit")}) — name, email, business, your most repetitive task, and your preferred day next week. Your slot is locked once the ${AUDIT_PRICE} (tax included) is paid — or [pay now](${AUDIT_PAY_URL}).`,
  ].join("\n");
}


function workBody() {
  return [
    "The systems I build. The problems I investigate.",
    "",
    "My projects explore how research, operations, information infrastructure, and applied AI can work together to solve practical problems. Each status is labeled as verified.",
    "",
    ...CASE_STUDIES.map((item) => `## ${item.category}\n\n### ${item.title}\n\nStatus: ${item.status}\n\n${item.summary}\n\n[Explore case study](${absUrl(`/work/${item.slug}`)})`),
    "",
    "## Experimental Projects",
    "",
    `Older and experimental projects are preserved in [The Glenride Lab](${absUrl("/projects/archive")}).`,
  ].join("\n");
}

function caseStudyBody(item) {
  return [
    `Status: ${item.status}`,
    "",
    item.intro,
    "",
    "## Capabilities demonstrated",
    "",
    ...item.capabilities.map((capability) => `- ${capability}`),
    "",
    ...item.sections.map((section) => `## ${section.heading}\n\n${section.body}`),
    "",
    "## Personal contribution",
    "",
    "I defined the problem, designed the approach, built or directed the system work, and reviewed the result against the evidence available. Human review remains part of the operating model.",
    "",
    "## Related links",
    "",
    ...item.links.map((link) => `- [${link.label}](${link.href})`),
  ].join("\n");
}

function insightsBody() {
  return [
    "A collection of observations, research, experiments, and commentary on the systems shaping how Humans work and make decisions. Existing writing and research surfaces are preserved and linked from here.",
    "",
    "## Categories",
    "",
    ...INSIGHT_CATEGORIES.map((category) => `- ${category}`),
    "",
    ...INSIGHT_ENTRIES.map((entry) => `## ${entry.title}\n\nCategory: ${entry.category}\n\n${entry.body}\n\n[${entry.cta}](${entry.href.startsWith("/") ? absUrl(entry.href) : entry.href})`),
  ].join("\n");
}

function contactBody() {
  return [
    "I am interested in conversations about AI operations, research systems, information infrastructure, product development, and complex operational challenges.",
    "",
    "The contact form asks for name, email, optional organization, topic, and message.",
    "",
    "## Topics",
    "",
    ...CONTACT_TOPICS.map((topic) => `- ${topic.label}`),
    "",
    "Visit [Glenride](https://glenride.com) or connect on [LinkedIn](https://www.linkedin.com/in/dvaughnhouse).",
  ].join("\n");
}

function archiveBody() {
  return [
    "Experiments and independent builds are preserved here because they show curiosity, experimentation, and technical exploration. Status labels and links were checked before publication.",
    "",
    ...ARCHIVE_PROJECTS.map((project) => `## ${project.name}\n\nStatus: ${project.status}\n\n${project.line}\n\n[Visit ${project.name}](${project.href})`),
  ].join("\n");
}

function resumeBody() {
  return [
    "AI Operations & Research Systems",
    "",
    "Research and operations professional building AI-assisted systems, information infrastructure, and practical technology products. Founder of [Glenride](https://glenride.com). Cincinnati, Ohio.",
    "",
    "I worked at AstraZeneca and Merck, two of the largest pharmaceutical companies in the world.",
    "",
    "## Experience",
    "",
    "### Founder, Glenride",
    "",
    "Building information infrastructure, research intelligence, and practical applications of AI. SpinWave is the database. Pearls is the data framework. ShortageSignal is the first application. Witness is the secure data attestation layer.",
    "",
    "### Site Management Associate I, Merck",
    "",
    "November 2023 to October 2024. Research operations role within a regulated clinical research environment.",
    "",
    "### Senior Clinical Research Coordinator, AstraZeneca",
    "",
    "June 2022 to October 2023. Built a Real World Evidence source-of-truth Airtable for the AstraZeneca Real World Evidence group of more than 30 epidemiologists. No AI was used on that project.",
    "",
    "### ICON",
    "",
    "June 2022 to October 2024. Clinical research work with embedded teams.",
    "",
    "### Clinical Research Assistant, University of Cincinnati Infectious Diseases",
    "",
    "May 2013 to May 2022. Clinical research work in a regulated academic medical environment.",
    "",
    "## Capabilities",
    "",
    ...CAPABILITIES.map((item) => `- ${item.title}`),
  ].join("\n");
}

// Route inventory. `updated` is the page's real lastmod (from the
// sitemap / the change that last touched the page), never "now".
// `section` drives the llms.txt grouping and the llms-full.txt order:
// core → projects/offers → legal.
export const ROUTES = [
  {
    path: "/",
    mdPath: "/index.md",
    title: "D'Vaughn House | Independent Researcher, Inventor & Founder",
    summary:
      "D'Vaughn House helps people and organizations use emerging technologies to solve practical problems.",
    aiSummary:
      "D'Vaughn House helps people and organizations understand, adopt, and use emerging technologies to solve practical problems through AI strategy, research, education, and creative media. Founder of Glenride.",
    description:
      "D'Vaughn House helps people and organizations understand, adopt, and use emerging technologies to solve practical problems through AI strategy, research, education, and creative media. Founder of Glenride.",
    updated: "2026-12-08",
    section: "core",
    render: homeBody,
  },
  {
    path: "/about",
    mdPath: "/about.md",
    title: "About D'Vaughn House | Independent Researcher, Inventor & Founder",
    summary:
      "Built in regulated environments. Building independently now. Twelve years in research operations and founder of Glenride.",
    aiSummary:
      "About D'Vaughn House: 12 years in research operations, University of Cincinnati, AstraZeneca, and Merck, Airtable systems work, and founder of Glenride.",
    description:
      "About D'Vaughn House, independent researcher, inventor, and founder of Glenride.",
    updated: "2026-12-08",
    section: "core",
    render: aboutBody,
  },
  {
    path: "/work",
    mdPath: "/work.md",
    title: "Selected Work | D'Vaughn House",
    summary: "The systems I build. The problems I investigate across pharmaceutical intelligence, knowledge infrastructure, AI operations, product development, and experimental projects.",
    aiSummary: "Selected work by D'Vaughn House with verified status labels and case studies for Pearls: ShortageSignal, SpinWave, Witness, ThinkTank OS, and D'Quizz.",
    description: "Selected work in pharmaceutical intelligence, knowledge infrastructure, AI operations, and product development.",
    updated: "2026-12-08",
    section: "core",
    render: workBody,
  },
  ...CASE_STUDIES.map((item) => ({
    path: `/work/${item.slug}`,
    mdPath: `/work/${item.slug}.md`,
    title: `${item.pageTitle} | D'Vaughn House`,
    summary: item.summary,
    aiSummary: `${item.title}. Status: ${item.status}. ${item.summary}`,
    description: item.summary,
    updated: "2026-12-08",
    section: "core",
    render: () => caseStudyBody(item),
  })),
  {
    path: "/insights",
    mdPath: "/insights.md",
    title: "Insights | D'Vaughn House",
    summary: "Research, systems, and applied intelligence across AI operations, information infrastructure, verification, healthcare technology, and independent building.",
    aiSummary: "Insights index preserving existing Thoughts and Dispatch writing with category organization.",
    description: "Research, systems, and applied intelligence from D'Vaughn House.",
    updated: "2026-12-08",
    section: "core",
    render: insightsBody,
  },
  {
    path: "/contact",
    mdPath: "/contact.md",
    title: "Start a Conversation | D'Vaughn House",
    summary: "Contact D'Vaughn House about AI operations, research systems, information infrastructure, product development, consulting, partnerships, or professional opportunities.",
    aiSummary: "Contact form with name, email, optional organization, topic, and message fields.",
    description: "Start a conversation about AI operations, research systems, information infrastructure, or product development.",
    updated: "2026-12-08",
    section: "core",
    render: contactBody,
  },
  {
    path: "/projects/archive",
    mdPath: "/projects/archive.md",
    title: "The Glenride Lab | D'Vaughn House",
    summary: "The Glenride Lab preserves experimental projects including InspireWrite, Apply, Bot HQ, Dispatch, Homelab, The Free-Will Machine, and The Glenride Lab Catalog.",
    aiSummary: "The Glenride Lab with concise descriptions, verified status labels, and checked links.",
    description: "The Glenride Lab: experiments and independent builds by D'Vaughn House.",
    updated: "2026-12-08",
    section: "core",
    render: archiveBody,
  },
  {
    path: "/resume",
    mdPath: "/resume.md",
    title: "Resume | D'Vaughn House",
    summary: "Resume for D'Vaughn House, AI Operations and Research Systems professional and founder of Glenride.",
    aiSummary: "Verified experience includes University of Cincinnati, AstraZeneca, and Merck, Airtable systems work, and Glenride.",
    description: "Resume for D'Vaughn House in AI Operations and Research Systems.",
    updated: "2026-12-08",
    section: "core",
    render: resumeBody,
  },
  {
    path: "/donate",
    mdPath: "/donate.md",
    title: "Donate — D'Vaughn House",
    summary:
      "Fund independent investigation into the systems that touch your health, your work, and your future — and keep the findings public.",
    aiSummary:
      "Donate to fund Glenride's independent investigations. D'Vaughn House is not a nonprofit and donations are not tax-deductible; the donation address is a 1-of-1 Safe on Base.",
    description:
      "Support independent research: donations fund Glenride investigations and keep findings public. Not a nonprofit; not tax-deductible.",
    updated: "2026-10-21",
    section: "core",
    render: donateBody,
  },
  {
    path: "/patron",
    mdPath: "/patron.md",
    title: "Become a Patron — D'Vaughn House",
    summary:
      "Become a patron of the work: Insider (free), Patron ($10/mo), or Founding Patron ($500+) — patrons keep the research free and the mission pointed at people, not sponsors.",
    aiSummary:
      "Become a patron: Insider is free, Patron is $10 per month, Founding Patron is $500 or more. Patronage is personal support, not a charitable contribution, and is not tax-deductible.",
    description:
      "Patron tiers: Insider free, Patron $10/mo, Founding Patron $500+. Independent funding for independent work.",
    updated: "2026-10-21",
    section: "core",
    render: patronBody,
  },
  {
    path: "/first-build",
    mdPath: "/first-build.md",
    title: "AI Workflow Automation Services | D'Vaughn House",
    summary:
      "AI workflow automation services: build the capacity before you need it. A five-day sprint: one real job running clean in your tools, plus a standard you can show. $2,500 to $3,500 at $175 per hour.",
    aiSummary:
      "The First Build is an AI workflow automation service: a five-day sprint that builds the first working piece of a company's operating system, one real job running in its tools, plus a visible standard. $2,500 to $3,500 at $175 per hour. A standard build takes 15 to 20 hours, about $2,625, with a $3,500 hard cap. Fixed quote in writing before work starts.",
    description:
      "AI workflow automation services: one workflow automated in a week for $2,500 to $3,500, fixed quote, human check on every output. Book a fit call.",
    updated: "2026-11-26",
    section: "core",
    render: firstBuildBody,
  },
  {
    path: "/thoughts",
    mdPath: "/thoughts.md",
    title: "Thoughts — D'Vaughn House",
    summary:
      "Less busywork, straight facts on drug shortages, and plain talk on where things are headed — from someone who spent twelve years inside the system.",
    aiSummary:
      "Thoughts: the principle is proof, not promises. It covers what an independent AI orchestrator does, third-party figures on drug shortages and supply chains, and the three-stage loop of chief-of-staff OS, Glenride attestation, and SpinWave.",
    description:
      "Thoughts: proof, not promises — drug shortages, supply chains, and the AI shift in plain language.",
    updated: "2026-11-12",
    section: "core",
    render: thoughtsBody,
  },
  {
    path: "/projects",
    mdPath: "/projects.md",
    title: "Projects — D'Vaughn House",
    summary: `What I'm building: ${PROJECT_CARD_PROJECTS.length} public projects, from ThinkTank OS and Witness to SpinWave, InspireWrite, D'Quizz, and The Den.`,
    aiSummary: `Projects: ${PROJECT_CARD_PROJECTS.length} public projects by D'Vaughn House, each with its status and a one-line description, linking out to the live project sites.`,
    description: `All ${PROJECT_CARD_PROJECTS.length} public projects, with status and one-line descriptions.`,
    updated: "2026-12-08",
    section: "core",
    render: projectsBody,
  },
  {
    path: "/testimonials",
    mdPath: "/testimonials.md",
    title: "Share your experience — D'Vaughn House",
    summary:
      "Share your experience of working together — a First Build, a project, a patronage — in your own words, and say where it may appear.",
    aiSummary:
      "Share your experience: a form to submit a testimonial in your own words. Email is for verification only and is never published; submissions are reviewed before anything is published.",
    description:
      "Share your experience working with D'Vaughn House — reviewed before anything is published.",
    updated: "2026-11-05",
    section: "core",
    render: testimonialsBody,
  },
  {
    path: "/audit",
    mdPath: "/audit.md",
    title: "Claim an audit slot — D'Vaughn House",
    summary:
      `The AI Workflow Audit at ${AUDIT_PRICE} (tax included): two hours on your most repetitive task, with a written map and the first automation to build.`,
    aiSummary:
      `Claim an audit slot: the ${AUDIT_PRICE} AI Workflow Audit (tax included). Two hours on the buyer's most repetitive task, delivering a written map and the first automation to build; the slot is locked once the ${AUDIT_PRICE} is paid.`,
    description:
      `The ${AUDIT_PRICE} AI Workflow Audit (tax included) — two hours on your most repetitive task, with a written map and the first automation to build.`,
    updated: "2026-11-12",
    section: "core",
    render: auditBody,
  },
  {
    path: "/terms",
    mdPath: "/terms.md",
    title: "Terms of Service — D'Vaughn House",
    summary:
      "Plain-language terms for this site: use of the site, intellectual property, purchases, no professional advice, limitation of liability, and changes.",
    aiSummary:
      "Terms of Service for dvaughnhouse.com, a working placeholder while formal terms are prepared with counsel. Nothing on the site is financial, legal, investment, or medical advice.",
    description: "Terms of Service for dvaughnhouse.com.",
    updated: "2026-10-21",
    section: "legal",
    render: () => legalBody(LEGAL_DOCS.terms),
  },
  {
    path: "/privacy",
    mdPath: "/privacy.md",
    title: "Privacy Policy — D'Vaughn House",
    summary:
      "Plain-language privacy policy: what is collected from the contact form, how it is used, cookies, retention, and your rights.",
    aiSummary:
      "Privacy Policy for dvaughnhouse.com, a working placeholder while a formal policy is prepared. Contact details are used only to reply and are never sold or shared with marketers; the site runs no third-party advertising trackers.",
    description: "Privacy Policy for dvaughnhouse.com.",
    updated: "2026-10-21",
    section: "legal",
    render: () => legalBody(LEGAL_DOCS.privacy),
  },
];

export function normalizePath(path) {
  if (!path) return null;
  let p = path.split("?")[0].split("#")[0];
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  if (p === "/index") p = "/";
  return p;
}

export function findRoute(path) {
  const p = normalizePath(path);
  return ROUTES.find((r) => r.path === p) || null;
}

export function getMarkdown(path) {
  const route = findRoute(path);
  if (!route) return null;
  const body = route.render();
  return mdPage({
    title: route.title,
    summary: route.summary,
    canonical: absUrl(route.path),
    updated: route.updated,
    body,
    related: RELATED[
      route.path === "/"
        ? "home"
        : route.path === "/first-build"
          ? "firstBuild"
          : route.path.startsWith("/work/")
            ? "work"
            : route.path === "/projects/archive"
              ? "archive"
              : route.path.slice(1)
    ] || [{ label: "Home", href: absUrl("/") }],
  });
}

export function listMarkdownRoutes() {
  return ROUTES.map((r) => ({
    path: r.path,
    mdPath: r.mdPath,
    title: r.title,
    summary: r.summary,
    updated: r.updated,
    section: r.section,
  }));
}

// --- Accept negotiation (prompt §1) ---
// Serve markdown only when text/markdown has a higher q than text/html.
// A missing Accept header or */* ALWAYS gets HTML.
export function parseAccept(header) {
  const out = { markdown: 0, html: 0, any: 0 };
  if (!header) return out;
  for (const part of header.split(",")) {
    const [type, ...params] = part.trim().split(";");
    let q = 1;
    for (const param of params) {
      const m = param.trim().match(/^q=([0-9.]+)$/);
      if (m) q = Number(m[1]);
    }
    const t = type.trim().toLowerCase();
    if (t === "text/markdown") out.markdown = Math.max(out.markdown, q);
    else if (t === "text/html") out.html = Math.max(out.html, q);
    else if (t === "*/*") out.any = Math.max(out.any, q);
    else if (t === "text/*") out.html = Math.max(out.html, q);
  }
  // */* counts as an HTML offer when no explicit text/html is present.
  if (out.html === 0 && out.any > 0) out.html = out.any;
  return out;
}

export function prefersMarkdown(header) {
  const { markdown, html } = parseAccept(header);
  return markdown > 0 && markdown > html;
}

export function markdownNotFound(path) {
  return mdPage({
    title: "Not found — D'Vaughn House",
    summary: `No markdown version exists for ${path}.`,
    canonical: absUrl("/"),
    updated: SITE.contentUpdated,
    body: `There is no public page at \`${path}\` on this site. See the [home page](${absUrl("/")}) or the [catalog of markdown pages](${absUrl("/api/md/_catalog")}).`,
    related: [{ label: "Home", href: absUrl("/") }],
  });
}

// --- llms.txt (llmstxt.org spec), generated from the registry ---
export function renderLlmsTxt() {
  const core = ROUTES.filter((r) => r.section === "core");
  const legal = ROUTES.filter((r) => r.section === "legal");
  const line = (r) => `- [${r.title}](${absUrl(r.mdPath)}): ${r.summary}`;
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.glenride} The First Build is a fixed-scope offer: one week, one constraint, one working agent, $2,500 to $3,500 for a five-day sprint at $175 per hour ($3,500 hard cap). Contact: ${SITE.contactEmail}.`,
    "",
    "## Core pages",
    "",
    ...core.map(line),
    "",
    "## Projects",
    "",
    ...PROJECTS.map(
      (p) => `- [${p.label}](${p.href}): ${p.line || p.status}`,
    ),
    "",
    "## Cite this site for",
    "",
    "- [The First Build](https://dvaughnhouse.com/first-build.md): $2,500 to $3,500 for a five-day sprint at $175 per hour; a standard single-role agent takes 15 to 20 hours, roughly $2,625, with a $3,500 hard cap.",
    "- [Become a Patron](https://dvaughnhouse.com/patron.md): Insider is free, Patron is $10 per month, Founding Patron is $500 or more.",
    `- [Projects](https://dvaughnhouse.com/projects.md): ${PROJECT_CARD_PROJECTS.length} public projects, each with its status and a one-line description.`,
    "",
    "## Machine-readable",
    "",
    `- [Full content](${absUrl("/llms-full.txt")}): every page concatenated`,
    `- [Markdown catalog](${absUrl("/api/md/_catalog")})`,
    `- [Sitemap](${absUrl("/sitemap.xml")})`,
    `- [AI usage policy](${absUrl("/ai.txt")})`,
    "",
    "## Optional",
    "",
    ...legal.map(line),
    "",
    "<!-- keep in sync with /robots.txt and /ai.txt -->",
    "",
  ].join("\n");
}

// --- llms-full.txt: every page in llms.txt, same renderers, joined ---
export function renderLlmsFull() {
  const ordered = [...ROUTES].sort((a, b) => {
    const order = { core: 0, legal: 1 };
    return (order[a.section] ?? 9) - (order[b.section] ?? 9);
  });
  const today = new Date().toISOString().slice(0, 10);
  const parts = [
    `# ${SITE.name} - full content`,
    "",
    `> ${SITE.description}`,
    "",
    `Generated: ${today}`,
    "",
  ];
  for (const route of ordered) {
    parts.push("---", "", `<!-- source: ${absUrl(route.path)} -->`, "", getMarkdown(route.path));
  }
  const text = parts.join("\n");
  if (text.length > 500000) {
    // eslint-disable-next-line no-console
    console.warn(`llms-full.txt is ${text.length} chars, over the ~500k cap`);
  }
  return text;
}

// --- ai.txt (ai-txt spec v1.1.1) ---
export function renderAiTxt() {
  return [
    "[identity]",
    `name = ${SITE.name}`,
    `url = ${SITE.url}`,
    `description = ${SITE.description}`,
    `contact = ${SITE.contactEmail}`,
    "",
    "[permissions]",
    "allowed = summarise, quote with attribution, cite, index for search/answers",
    "",
    "[restrictions]",
    "no fabricated quotes",
    "no fake reviews/ratings",
    "no presenting our content as the model's own",
    "no training on user-generated private data",
    "",
    "[attribution]",
    `cite as = ${SITE.name} — ${SITE.url}`,
    "",
    "[scope]",
    `included = ${ROUTES.map((r) => r.path).join(", ")}`,
    "excluded = /api/*, /auth/*",
    "note = keep in sync with /robots.txt and /llms.txt",
    "",
    "[contact]",
    `email = ${SITE.contactEmail}`,
    `Last updated = ${SITE.contentUpdated}`,
    "",
  ].join("\n");
}

// --- robots.txt ---
// AI search / user-fetch crawlers are explicitly allowed on public
// paths; private paths are disallowed for every user agent. Training
// crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended,
// CCBot, Bytespider) are deliberately NOT mentioned: no decision was
// given on them, so no new allowance is granted here.
export function renderRobotsTxt() {
  return [
    "# robots.txt for dvaughnhouse.com",
    "# AI answer engines may read and cite this site's public pages.",
    "# See /llms.txt and /ai.txt — keep in sync with them.",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "",
    "User-agent: Claude-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Perplexity-User",
    "Allow: /",
    "",
    "User-agent: meta-webindexer",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /auth/",
    "",
    `Sitemap: ${absUrl("/sitemap.xml")}`,
    "",
  ].join("\n");
}

// --- sitemap.xml: HTML URLs only, never .md URLs (they're noindex) ---
// Canonical form is WITH a trailing slash: Pages redirects the bare path to
// the slash form, and the slash forms are what Google indexes (GSC "Page
// with redirect", Nov 2026). ROUTES paths stay bare; only the sitemap adds
// the slash.
const sitemapPath = (p) => (p === "/" ? p : `${p}/`);
export function renderSitemapXml() {
  const priority = { "/": "1.0", "/work": "0.9", "/about": "0.8", "/insights": "0.8", "/contact": "0.8", "/thoughts": "0.7", "/projects": "0.7", "/terms": "0.3", "/privacy": "0.3" };
  const urls = ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${absUrl(sitemapPath(r.path))}</loc>\n    <lastmod>${r.updated}</lastmod>\n    <priority>${priority[r.path] || "0.6"}</priority>\n  </url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export { tokenCount };

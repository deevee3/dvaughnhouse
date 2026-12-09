import { useEffect, useState } from "react";
import heroLight from "./assets/hero-network-light.webp";
import heroDark from "./assets/hero-network-dark.webp";
import dquizzLockup from "./assets/dquizz-lockup.webp";
import { CloseSection } from "./home.jsx";
import {
  ARCHIVE_PROJECTS,
  CAPABILITIES,
  CASE_STUDIES,
  GLENRIDE_LAYERS,
  INSIGHT_CATEGORIES,
  INSIGHT_ENTRIES,
  caseStudyBySlug,
} from "./data/work-content.js";

const wrap = "mx-auto max-w-6xl px-6 lg:px-8";
const eyebrow =
  "font-mono text-xs font-bold uppercase tracking-widest text-sienna-deep dark:text-sienna";
const h2 =
  "font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl dark:text-cream";
const body =
  "text-[1.0625rem] leading-[1.7] text-ink-soft dark:text-cream-soft";
const card =
  "rounded-2xl border border-line bg-paper p-7 dark:border-line-dark dark:bg-night-card";
const primaryBtn =
  "inline-flex items-center rounded-full bg-sienna px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sienna-deep hover:text-paper";
const secondaryBtn =
  "inline-flex items-center rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-sienna-deep hover:text-sienna-deep dark:border-cream/30 dark:text-cream dark:hover:border-sienna dark:hover:text-sienna";
const textLink =
  "font-semibold text-sienna-deep underline underline-offset-4 transition-colors hover:text-ink dark:text-sienna dark:hover:text-cream";

function StatusPill({ status }) {
  return (
    <span className="inline-flex rounded-full border border-sienna-deep/40 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sienna-deep dark:border-sienna/50 dark:text-sienna">
      {status}
    </span>
  );
}

export function ArchitectureDiagram() {
  return (
    <div className={card} aria-label="Glenride architecture">
      <p className={eyebrow}>Glenride architecture</p>
      <p className="mt-3 font-display text-2xl font-bold text-ink dark:text-cream">
        Glenride is the business.
      </p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {GLENRIDE_LAYERS.map((layer, index) => (
          <li
            key={layer.name}
            className="rounded-xl border border-line bg-paper-deep p-5 dark:border-line-dark dark:bg-night-deep"
          >
            <p className="font-mono text-xs font-bold text-sienna-deep dark:text-sienna">
              Layer {index + 1}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-ink dark:text-cream">
              {layer.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-cream-soft">
              {layer.role}
            </p>
            <a className={`${textLink} mt-3 inline-block text-sm`} href={layer.href}>
              {layer.linkLabel}
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm leading-relaxed text-ink-soft dark:text-cream-soft">
        Witness attestation, blockchain anchoring, and the public registry
        support examination of records. The layers have distinct
        responsibilities and form one broader information infrastructure
        initiative.
      </p>
    </div>
  );
}

export function PortfolioHomeSections() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-cream" aria-label="Introduction">
        <picture aria-hidden="true" className="absolute inset-0 -z-10">
          <source media="(prefers-color-scheme: dark)" srcSet={heroDark} />
          <img
            src={heroLight}
            alt=""
            className="h-full w-full object-cover opacity-45"
            fetchPriority="high"
          />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/55" />
        <div className={`${wrap} pb-20 pt-36 sm:pb-24 sm:pt-44`}>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-sienna">
            Research Operations | Applied AI | Systems Development
          </p>
          <p className="mt-6 font-display text-2xl font-bold text-cream">
            D&rsquo;Vaughn House
          </p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-cream-soft">
            AI Operations &amp; Research Systems
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            I build systems that make complex work easier to understand, verify, and execute.
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-cream">
            I bring together research operations, systems thinking, and applied AI to solve problems involving fragmented information and complex workflows.
          </p>
          <p className="mt-5 max-w-3xl text-[1.0625rem] leading-[1.7] text-cream-soft">
            I bring 12 years in research operations to independent technology products and AI-assisted systems. Today, my work focuses on information infrastructure, research intelligence, workflow automation, and the systems that help Humans make better-informed decisions.
          </p>
          <p className="mt-5 max-w-3xl text-[1.0625rem] leading-[1.7] text-cream-soft">
            Understand the system. Build your way out.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="/work" className={primaryBtn}>
              Explore my work
            </a>
            <a
              href="/about"
              className="inline-flex items-center rounded-full border border-cream/50 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-sienna hover:text-sienna"
            >
              About D&rsquo;Vaughn
            </a>
            <a href="https://glenride.com" className="font-semibold text-sienna underline underline-offset-4 hover:text-cream">
              Explore Glenride
            </a>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 sm:py-20`} aria-labelledby="capabilities-heading">
        <p className={eyebrow}>Professional capabilities</p>
        <h2 id="capabilities-heading" className={`${h2} mt-4 max-w-3xl`}>
          Where research, operations, and technology meet.
        </h2>
        <p className={`${body} mt-5 max-w-3xl`}>
          My work sits at the intersection of complex operations and practical technology. I focus on understanding how information moves through a system, where processes break down, and how better-designed tools can improve the result.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <article key={item.title} className={card}>
              <h3 className="font-display text-xl font-bold text-ink dark:text-cream">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-cream-soft">
                {item.body}
              </p>
            </article>
          ))}
        </div>
        <ul className="mt-10 grid gap-3 text-sm font-medium text-ink sm:grid-cols-2 dark:text-cream">
          <li>12 years in research operations.</li>
          <li>Experience in regulated research environments.</li>
          <li>Airtable subject-matter expertise.</li>
          <li>Independent founder and builder of Glenride.</li>
        </ul>
      </section>

      <section className="border-y border-line bg-paper-deep py-16 sm:py-20 dark:border-line-dark dark:bg-night-deep" aria-labelledby="selected-work-heading">
        <div className={wrap}>
          <p className={eyebrow}>Selected work</p>
          <h2 id="selected-work-heading" className={`${h2} mt-4`}>
            The work. The systems I actually build.
          </h2>
          <p className={`${body} mt-5 max-w-3xl`}>
            I use independent product development to investigate real problems, test ideas, and develop practical solutions. Each project demonstrates a different aspect of my approach to systems, research, and technology.
          </p>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {CASE_STUDIES.map((item) => (
              <article key={item.slug} className={card}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className={eyebrow}>{item.category}</p>
                  <StatusPill status={item.status} />
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold text-ink dark:text-cream">
                  {item.title}
                </h3>
                <p className={`${body} mt-4`}>{item.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${item.title} capabilities`}>
                  {item.capabilities.slice(0, 4).map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full bg-paper-deep px-3 py-1 text-xs font-medium text-ink-soft dark:bg-night-deep dark:text-cream-soft"
                    >
                      {capability}
                    </li>
                  ))}
                </ul>
                <a href={`/work/${item.slug}`} className={`${primaryBtn} mt-7`}>
                  Explore case study
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PortfolioHomeClose() {
  return (
    <>
      <section className={`${wrap} py-16 sm:py-20`} aria-labelledby="background-heading">
        <p className={eyebrow}>Professional background</p>
        <h2 id="background-heading" className={`${h2} mt-4 max-w-3xl`}>
          Built in regulated environments. Building independently now.
        </h2>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <p className={body}>
            My professional foundation comes from 12 years in research operations. I have worked in environments where documentation, process integrity, data quality, and accountability are essential.
          </p>
          <p className={body}>
            That experience shaped how I approach technology. Automation should make complex work more manageable, consistent, and transparent without removing Human judgment.
          </p>
        </div>
        <a href="/about" className={`${secondaryBtn} mt-8`}>
          Read my story
        </a>
      </section>

      <section className="bg-night py-16 text-cream sm:py-20" aria-labelledby="philosophy-heading">
        <div className={wrap}>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-sienna">
            Working philosophy
          </p>
          <h2 id="philosophy-heading" className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            The machine proposes. The Human decides.
          </h2>
          <p className="mt-6 max-w-3xl text-[1.0625rem] leading-[1.7] text-cream-soft">
            Technology should expand Human capacity, not replace Human responsibility. I am interested in systems that make work more accessible, information more useful, and decisions more informed. Good technology should be understandable, accountable, and built around problems that actually matter.
          </p>
        </div>
      </section>

      <section className={`${wrap} py-16 sm:py-20`} aria-labelledby="glenride-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <p className={eyebrow}>Glenride</p>
            <h2 id="glenride-heading" className={`${h2} mt-4`}>
              Independent systems development through Glenride.
            </h2>
            <p className={`${body} mt-6`}>
              Glenride is my independent company and the environment where I develop and test ideas involving information infrastructure, research intelligence, and practical applications of AI.
            </p>
            <p className={`${body} mt-4`}>
              Its work focuses on turning fragmented public information into structured, useful, and verifiable knowledge. Glenride brings together the infrastructure, data framework, applications, and verification capabilities behind this work.
            </p>
            <a href="https://glenride.com" className={`${primaryBtn} mt-8`}>
              Explore Glenride
            </a>
            <p className="mt-4 text-sm text-ink-soft dark:text-cream-soft">
              Explore the products, research, and infrastructure being developed through Glenride.
            </p>
          </div>
          <ArchitectureDiagram />
        </div>
      </section>
    </>
  );
}

export function WorkPage() {
  useEffect(() => {
    document.title = "Selected Work | D'Vaughn House";
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={`${wrap} py-16 sm:py-20`}>
      <p className={eyebrow}>Selected work</p>
      <h1 className="mt-4 max-w-4xl font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl dark:text-cream">
        The systems I build. The problems I investigate.
      </h1>
      <p className={`${body} mt-6 max-w-3xl`}>
        My projects explore how research, operations, information infrastructure, and applied AI can work together to solve practical problems. Some are functioning products. Others are ongoing systems or research initiatives. Each status is labeled as verified.
      </p>
      <div className="mt-12 space-y-14">
        {CASE_STUDIES.map((item) => (
          <section key={item.slug} aria-labelledby={`work-${item.slug}`}>
            <div className="flex flex-wrap items-center gap-4">
              <h2 id={`work-${item.slug}`} className="font-display text-3xl font-bold text-ink dark:text-cream">
                {item.category}
              </h2>
              <StatusPill status={item.status} />
            </div>
            <article className={`${card} mt-5`}>
              <h3 className="font-display text-2xl font-bold text-ink dark:text-cream">{item.title}</h3>
              <p className={`${body} mt-3 max-w-3xl`}>{item.summary}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href={`/work/${item.slug}`} className={primaryBtn}>Explore case study</a>
                {item.links[0] ? (
                  <a href={item.links[0].href} className={textLink}>{item.links[0].label}</a>
                ) : null}
              </div>
            </article>
          </section>
        ))}
        <section aria-labelledby="work-experimental">
          <h2 id="work-experimental" className="font-display text-3xl font-bold text-ink dark:text-cream">
            Experimental Projects
          </h2>
          <article className={`${card} mt-5`}>
            <h3 className="font-display text-2xl font-bold text-ink dark:text-cream">Experiments and independent builds</h3>
            <p className={`${body} mt-3 max-w-3xl`}>
              Older and experimental projects are preserved in the archive with concise descriptions, accurate status labels, and verified links.
            </p>
            <a href="/projects/archive" className={`${primaryBtn} mt-6`}>Explore the archive</a>
          </article>
        </section>
      </div>
    </div>
  );
}

export function CaseStudyPage({ slug }) {
  const item = caseStudyBySlug(slug);
  useEffect(() => {
    if (item) document.title = `${item.pageTitle} | D'Vaughn House`;
    window.scrollTo(0, 0);
  }, [item]);
  if (!item) return null;
  return (
    <article className={`${wrap} py-16 sm:py-20`}>
      <p className={eyebrow}>{item.category}</p>
      <h1 className="mt-4 max-w-4xl font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl dark:text-cream">
        {item.pageTitle}
      </h1>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <StatusPill status={item.status} />
        <p className="font-display text-2xl font-bold text-ink dark:text-cream">{item.title}</p>
      </div>
      <p className={`${body} mt-7 max-w-3xl text-lg`}>{item.intro}</p>
      {item.slug === "product-development" ? (
        <img
          src={dquizzLockup}
          alt="D'Quizz product lockup"
          className="mt-10 max-w-md rounded-2xl border border-line bg-paper p-6 dark:border-line-dark dark:bg-night-card"
          loading="lazy"
        />
      ) : null}
      <section className="mt-12" aria-labelledby="case-capabilities">
        <h2 id="case-capabilities" className="font-display text-3xl font-bold text-ink dark:text-cream">
          Capabilities demonstrated
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.capabilities.map((capability) => (
            <li key={capability} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink dark:border-line-dark dark:text-cream">
              {capability}
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="space-y-10">
          {item.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-3xl font-bold text-ink dark:text-cream">{section.heading}</h2>
              <p className={`${body} mt-4 max-w-3xl`}>{section.body}</p>
            </section>
          ))}
          <section>
            <h2 className="font-display text-3xl font-bold text-ink dark:text-cream">Personal contribution</h2>
            <p className={`${body} mt-4 max-w-3xl`}>
              I defined the problem, designed the approach, built or directed the system work, and reviewed the result against the evidence available. Human review remains part of the operating model.
            </p>
          </section>
        </div>
        <aside className="space-y-6">
          {(item.slug === "pharmaceutical-intelligence" || item.slug === "spinwave" || item.slug === "witness") ? (
            <ArchitectureDiagram />
          ) : null}
          <div className={card}>
            <h2 className="font-display text-2xl font-bold text-ink dark:text-cream">Related links</h2>
            <ul className="mt-4 space-y-3">
              {item.links.map((link) => (
                <li key={link.href + link.label}>
                  <a href={link.href} className={textLink}>{link.label}</a>
                </li>
              ))}
              <li><a href="/work" className={textLink}>Return to selected work</a></li>
              <li><a href="/contact" className={textLink}>Start a conversation</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}

export function InsightsPage() {
  const [category, setCategory] = useState("All");
  useEffect(() => {
    document.title = "Insights | D'Vaughn House";
    window.scrollTo(0, 0);
  }, []);
  const entries = category === "All"
    ? INSIGHT_ENTRIES
    : INSIGHT_ENTRIES.filter((entry) => entry.category === category);
  return (
    <div className={`${wrap} py-16 sm:py-20`}>
      <p className={eyebrow}>Insights</p>
      <h1 className="mt-4 max-w-4xl font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl dark:text-cream">
        Research, Systems, and Applied Intelligence
      </h1>
      <p className={`${body} mt-6 max-w-3xl`}>
        A collection of observations, research, experiments, and commentary on the systems shaping how Humans work and make decisions. Existing writing and research surfaces are preserved and linked from here.
      </p>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter insights by category">
        {["All", ...INSIGHT_CATEGORIES].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${category === item ? "bg-sienna text-ink" : "border border-line text-ink hover:border-sienna-deep dark:border-line-dark dark:text-cream"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {entries.map((entry) => (
          <article key={entry.title} className={card}>
            <p className={eyebrow}>{entry.featured ? "Featured. " : ""}{entry.category}</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink dark:text-cream">{entry.title}</h2>
            <p className={`${body} mt-3`}>{entry.body}</p>
            <a href={entry.href} className={`${textLink} mt-5 inline-block`}>{entry.cta}</a>
          </article>
        ))}
      </div>
      {entries.length === 0 ? (
        <p className={`${body} mt-10`}>No published entry is listed in this category yet.</p>
      ) : null}
    </div>
  );
}

export function ArchivePage() {
  useEffect(() => {
    document.title = "Experiments and Independent Builds | D'Vaughn House";
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={`${wrap} py-16 sm:py-20`}>
      <p className={eyebrow}>Projects archive</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl dark:text-cream">
        Experiments and Independent Builds
      </h1>
      <p className={`${body} mt-6 max-w-3xl`}>
        Older projects are preserved here because they show curiosity, experimentation, and technical exploration. Status labels and links were checked before publication.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ARCHIVE_PROJECTS.map((project) => (
          <article key={project.name} className={card}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-cream">{project.name}</h2>
              <StatusPill status={project.status} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-cream-soft">{project.line}</p>
            <a href={project.href} className={`${textLink} mt-5 inline-block text-sm`}>
              Visit {project.name}
            </a>
          </article>
        ))}
      </div>
      <p className={`${body} mt-10`}>
        The full project index remains available at <a href="/projects" className={textLink}>Projects</a>.
      </p>
    </div>
  );
}

export function ContactPage() {
  useEffect(() => {
    document.title = "Start a Conversation | D'Vaughn House";
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <div className={`${wrap} pt-16 sm:pt-20`}>
        <p className={eyebrow}>Contact</p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl dark:text-cream">
          Start a Conversation
        </h1>
        <p className={`${body} mt-6 max-w-3xl`}>
          I am interested in conversations about AI operations, research systems, information infrastructure, product development, and complex operational challenges. If you are building something, improving an existing system, or exploring a new approach to a difficult problem, I would be glad to hear from you.
        </p>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <a href="https://glenride.com" className={textLink}>Visit Glenride</a>
          <a href="https://www.linkedin.com/in/dvaughnhouse" className={textLink}>Connect on LinkedIn</a>
        </p>
      </div>
      <CloseSection
        heading="Let's talk about what needs building."
        intro="Choose the topic that best fits your inquiry. Your message is stored through the existing contact system and reviewed personally."
        defaultTopic="ai-operations"
      />
    </div>
  );
}

export function ResumePage() {
  useEffect(() => {
    document.title = "Resume | D'Vaughn House";
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20 lg:px-8">
      <p className={eyebrow}>Resume</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl dark:text-cream">
        D&rsquo;Vaughn House
      </h1>
      <p className="mt-4 font-display text-2xl font-bold text-ink dark:text-cream">
        AI Operations &amp; Research Systems
      </p>
      <p className={`${body} mt-6`}>
        Research and operations professional building AI-assisted systems, information infrastructure, and practical technology products. Founder of <a href="https://glenride.com" className={textLink}>Glenride</a>. Cincinnati, Ohio.
      </p>
      <p className={`${body} mt-4`}>
        I worked at AstraZeneca and Merck, two of the largest pharmaceutical companies in the world.
      </p>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        <a href="/contact" className={textLink}>Contact</a>
        <a href="https://www.linkedin.com/in/dvaughnhouse" className={textLink}>LinkedIn</a>
        <a href="/work" className={textLink}>Selected work</a>
      </p>
      <section className="mt-12" aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="font-display text-3xl font-bold text-ink dark:text-cream">Experience</h2>
        <div className="mt-6 space-y-8">
          <article>
            <h3 className="font-display text-xl font-bold text-ink dark:text-cream">Founder, Glenride</h3>
            <p className="text-sm font-semibold text-sienna-deep dark:text-sienna">Independent systems development</p>
            <p className={`${body} mt-2`}>Building information infrastructure, research intelligence, and practical applications of AI. Current architecture includes SpinWave as the database, Pearls as the data framework, ShortageSignal as the first application, and Witness as the secure data attestation layer.</p>
          </article>
          <article>
            <h3 className="font-display text-xl font-bold text-ink dark:text-cream">Site Management Associate I, Merck</h3>
            <p className="text-sm font-semibold text-sienna-deep dark:text-sienna">November 2023 to October 2024</p>
            <p className={`${body} mt-2`}>Research operations role within a regulated clinical research environment.</p>
          </article>
          <article>
            <h3 className="font-display text-xl font-bold text-ink dark:text-cream">Senior Clinical Research Coordinator, AstraZeneca</h3>
            <p className="text-sm font-semibold text-sienna-deep dark:text-sienna">June 2022 to October 2023</p>
            <p className={`${body} mt-2`}>Built a Real World Evidence source-of-truth Airtable for the AstraZeneca Real World Evidence group of more than 30 epidemiologists. The system was built one on one with Airtable. No AI was used on that project.</p>
          </article>
          <article>
            <h3 className="font-display text-xl font-bold text-ink dark:text-cream">ICON</h3>
            <p className="text-sm font-semibold text-sienna-deep dark:text-sienna">June 2022 to October 2024</p>
            <p className={`${body} mt-2`}>Clinical research work with embedded teams.</p>
          </article>
          <article>
            <h3 className="font-display text-xl font-bold text-ink dark:text-cream">Clinical Research Assistant, University of Cincinnati Infectious Diseases</h3>
            <p className="text-sm font-semibold text-sienna-deep dark:text-sienna">May 2013 to May 2022</p>
            <p className={`${body} mt-2`}>Clinical research work in a regulated academic medical environment, with responsibility for documentation, data quality, and participant-facing coordination.</p>
          </article>
        </div>
      </section>
      <section className="mt-12" aria-labelledby="resume-capabilities">
        <h2 id="resume-capabilities" className="font-display text-3xl font-bold text-ink dark:text-cream">Capabilities</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {CAPABILITIES.map((item) => (
            <li key={item.title} className="rounded-xl border border-line p-4 font-medium text-ink dark:border-line-dark dark:text-cream">{item.title}</li>
          ))}
        </ul>
      </section>
      <p className="mt-10 text-sm text-ink-soft dark:text-cream-soft">
        This page is the current web resume. Use your browser print function for a paper copy.
      </p>
    </div>
  );
}

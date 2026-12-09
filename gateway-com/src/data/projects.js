// Single source of truth for project copy on the gateway.
//
// One edit here propagates to every render site: the homepage rooms,
// the /projects cards, the bio parenthetical, the /thoughts Elsewhere
// entries, and the footer "The Den" link. A rename, URL change,
// or status flip is a one-field edit in this file — never a site-wide hunt.
//
// Fields: id, label (exact display name), href (exact URL), status
// (exact display string), state ("live" | "in-build" | "pre-launch" |
// "suspended"), line (exact one-line description; omitted where the
// project has no card line, e.g. the Den), and placement flags:
// room (homepage room), projects (/projects card), bioSystems (named
// in the bio parenthetical), elsewhere (/thoughts Elsewhere entry),
// lockup
// (D'Quizz lockup image instead of a line-art icon).
//
// btn is derived, never stored: every current button text is exactly
// the href minus "https://", so a URL change is a one-field edit.
//
// History note: Tress Column is the fair-launch platform renamed from
// Pearls (Nov 1, 2026); its landing page went live Nov 2, 2026 at
// tc.dvaughnhouse.com, and pearls.dvaughnhouse.com 301-redirects to it.
// The "renamed from Pearls" wording in the Tress Column line is accurate
// history, not a stale reference.

const RAW_PROJECTS = [
  {
    id: "thinktank",
    label: "ThinkTank OS",
    href: "/work/ai-operations",
    status: "In development",
    state: "in-build",
    line: "Internal AI operations system in use at Glenride. The commercial version remains in development and research.",
    room: true,
    projects: true,
  },
  {
    id: "witness",
    label: "Witness",
    href: "https://glenride.com/research/attestations",
    status: "Live — V1 shipped",
    state: "live",
    line: "The secure data attestation layer for evidence and examination of records and activities.",
    room: true,
    projects: true,
  },
  {
    id: "spinwave",
    label: "SpinWave",
    href: "https://spinwave.tech",
    status: "In development",
    state: "in-build",
    line: "The database and foundational knowledge infrastructure for Glenride.",
    room: true,
    projects: true,
    bioSystems: true,
  },
  {
    id: "inspirewrite",
    label: "InspireWrite",
    href: "https://inspirewrite.online",
    status: "Live",
    state: "live",
    line: "A Bible reader and spiritual journal focused on reading and private reflection.",
    room: true,
    projects: true,
  },
  {
    id: "dquizz",
    label: "D’Quizz",
    href: "https://dquizz.glenride.com",
    status: "Live — since October 22, 2026",
    state: "live",
    line: "A live quiz and survey platform that turns interactive experiences into structured responses and potential leads.",
    room: true,
    projects: true,
    lockup: true,
  },
  {
    id: "dispatch",
    label: "Dispatch",
    href: "https://blog.dvaughnhouse.com",
    status: "Live",
    state: "live",
    line: "Plain-language investigations into drug shortages, supply chains, and related systems.",
    projects: true,
    elsewhere: true,
  },
  {
    id: "bothq",
    label: "Bot HQ",
    href: "https://bots.dvaughnhouse.com/public",
    status: "Live — public status board",
    state: "live",
    line: "The bot team, live. A public status board for the bots that run the work — what they're doing, what they've done, and the receipts.",
    projects: true,
    elsewhere: true,
  },
  {
    id: "tress",
    label: "Tress Column",
    href: "https://tc.dvaughnhouse.com",
    status: "In development",
    state: "in-build",
    line: "A fair-launch platform with a live landing page while the exchange remains in build.",
    projects: true,
    bioSystems: true,
  },
  {
    id: "homelab",
    label: "Homelab",
    href: "https://homelab.dvaughnhouse.com",
    status: "Live",
    state: "live",
    line: "Public journal of home-lab builds.",
    projects: true,
  },
  {
    id: "freewill",
    label: "The Free-Will Machine",
    href: "https://freewill.dvaughnhouse.com",
    status: "Live",
    state: "live",
    line: "Interactive architecture study — AI machinery that can never override humans.",
    projects: true,
  },
  {
    id: "catalog",
    label: "The Glenride Lab Catalog",
    href: "https://catalog.glenride.com",
    status: "Live",
    state: "live",
    line: "An extension of The Glenride Lab: a public directory of Glenride work with search and filters.",
    projects: true,
  },
  {
    id: "apply",
    label: "Apply",
    href: "https://apply.glenride.com",
    status: "Live — since November 25, 2026",
    state: "live",
    line: "A startup job board organized around fresh postings.",
    projects: true,
  },
  {
    id: "rea",
    label: "Landing Page Synthesizer",
    href: "https://rea.dvaughnhouse.com",
    status: "Live",
    state: "live",
    line: "Paste a URL and get the page's design language back as tokens and a starter page.",
    projects: true,
  },
  {
    id: "skills",
    label: "Skills Directory",
    href: "https://skills.dvaughnhouse.com",
    status: "Live",
    state: "live",
    line: "Every skill in the harness, searchable and filterable by group.",
    projects: true,
  },
  {
    id: "den",
    label: "The Den",
    href: "https://den.dvaughnhouse.com",
    status: "In development",
    state: "in-build",
    elsewhere: true,
  },
];

export const PROJECTS = RAW_PROJECTS.map((p) => ({
  ...p,
  btn: p.href.replace(/^https:\/\//, ""),
}));

// Homepage rooms, in array order.
export const ROOM_PROJECTS = PROJECTS.filter((p) => p.room);

// /projects cards, in array order.
export const PROJECT_CARD_PROJECTS = PROJECTS.filter((p) => p.projects);

// Bio system order: SpinWave first, then Witness.
export const BIO_SYSTEM_IDS = ["spinwave", "witness"];

export function projectById(id) {
  return PROJECTS.find((p) => p.id === id);
}

// Resolves BIO_SYSTEM_IDS to display labels, in bio order.
export function bioSystemLabels() {
  return BIO_SYSTEM_IDS.map((id) => projectById(id).label);
}

// Homepage bio paragraphs, shared by the homepage (src/home.jsx) and
// the markdown registry (src/lib/md/registry.js). Pure module — the
// system names come from the central project module, as on the page.
import { bioSystemLabels } from "./projects.js";

export const BIO_PARAS = [
  "I help people and organizations understand, adopt, and use emerging technologies to solve practical problems. My work brings together AI strategy and workflow development, research and intelligence, education and workshops, and creative strategy and media.",
  `I am the founder of Glenride, an intelligence infrastructure company turning fragmented information into structured, verifiable knowledge. Through Glenride I build ${bioSystemLabels().join(", ")}.`,
  "I spent 12 years in pharmaceutical research operations, where documentation, data quality, and accountability matter. The machine proposes. The Human decides.",
];

import type { Publication } from "./types";

/**
 * ✏️  EDIT ME.
 *
 * This block is for RESEARCH OUTPUTS — not only peer-reviewed papers.
 * As an undergraduate without publications yet, the honest things to list are:
 *
 *   - a manuscript in preparation (with the venue you're targeting)
 *   - a poster or talk from a symposium / seminar / lab meeting
 *   - code, a dataset, or a benchmark you released
 *   - a technical report, thesis, or substantial coursework research paper
 *   - a literature review you wrote
 *
 * ⚠️  Do not invent publications, DOIs or venues. Reviewers check and a fake
 *     citation damages you far more than an empty section.
 *
 * IF YOU HAVE NOTHING TO LIST YET
 * -------------------------------
 * Delete every object in the `publications` array below (leave it as `[]`).
 * The whole section then hides itself automatically — that is completely normal
 * for an undergraduate and your research entry's question / contribution /
 * findings blocks carry the weight instead.
 *
 * WHEN YOU DO GET A PAPER
 * -----------------------
 * Change `publicationsHeading` to 'Publications' (and the nav label in
 * `src/components/Nav.astro` to match).
 */

/** Heading for the block. */
export const publicationsHeading = "Publications";

/** One line under the heading. Set to '' to hide. */
export const publicationsNote = "";

/**
 * How the site knows which author is you. Any author string containing one of
 * these is emphasised. Add the variants you publish under (e.g. "F. Surname").
 */
export const selfAliases: string[] = ["Saad Al Mahmud", "S. Al Mahmud"];

export const publications: Publication[] = [
  {
    title:
      "A Grounded Extraction Pipeline for Threat Advisory Triage: Comparative Evaluation of Hosted Language Models",
    authors: [
      "Saad Al Mahmud",
      "Abdullah Emon",
      "Md. Faysal Ahmed Fahim",
      "Rezaul Karim",
    ],
    venue: "IEEE ICCIT 2026",
    year: "2026",
    type: "Conference paper",
    platform: "Conference",
    status: "Accepted",
    topics: [
      "Artificial Intelligence",
      "NLP",
      "Large language models",
      "Cybersecurity",
    ],
  },
  {
    title: "A Novel Approach to Bangla News Photocard Classification",
    authors: [
      "Abdullah Emon",
      "Emran Ali",
      "Saad Al Mahmud",
      "Omar Faruk",
      "Md. Faysal Ahmed Fahim",
      "M. Jamshed Alam Patwary",
    ],
    venue: "IEEE ICCIT 2026",
    year: "2026",
    type: "Conference paper",
    platform: "Conference",
    status: "Accepted",
    // datasetUrl: 'https://doi.org/10.7910/DVN/W8K5BE',
    topics: [
      "Machine learning",
      "Computer vision",
      "Bangla NLP",
      "Misinformation detection",
    ],
  },
  {
    title:
      "ThreatGPT: LLM-Assisted Cyber Threat Intelligence Summarization and Alert Generation",
    authors: [
      "Saad Al Mahmud",
      "Abdullah Emon",
      "Md. Faysal Ahmed Fahim",
      "Rezaul Karim",
    ],
    venue: "CUCSU 1st National Research Festival 2026",
    year: "2026",
    type: "Poster",
    platform: "Poster",
    status: "Published",
    doi: "10.5281/zenodo.24554504",
    topics: [
      "Artificial Intelligence",
      "NLP",
      "Large language models",
      "Cybersecurity",
    ],
    // note: "100 public advisories across 5 hosted LLMs; 0.82 IoC extraction precision.",
  },
  // {
  //   title: '[Name of your poster or talk]',
  //   authors: ['Your Name'],
  //   venue: '[Undergraduate research symposium]',
  //   year: '2025',
  //   type: 'Poster',
  //   pdfUrl: '/research-poster.pdf',
  //   note: 'Replace or delete this if you have no poster.',
  // },
  // {
  //   title: '[Name of your code / dataset release]',
  //   authors: ['Your Name'],
  //   venue: 'GitHub release',
  //   year: '2025',
  //   type: 'Code & data',
  //   codeUrl: 'https://github.com/yourhandle/graph-scale',
  //   note: 'Reproducible benchmark harness for the datasets used in the project.',
  // },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy this block, paste above and fill it in:
  //
  // {
  //   title: '',
  //   authors: ['Your Name', ''],
  //   venue: '',                  // journal, conference, server, or 'Manuscript in preparation'
  //   year: '2026',
  //   type: 'Conference paper',   // 'Journal article' | 'Preprint' | 'Poster' | 'Talk' | 'Code & data' | 'Manuscript'
  //   platform: 'Conference',     // filter tab: Journal | Conference | Preprint | Poster | Talk | Dataset | Manuscript
  //   status: 'Published',        // optional: 'Under review' | 'Preprint' | 'In preparation'
  //   doi: '',
  //   url: '',
  //   pdfUrl: '',
  //   codeUrl: '',
  //   note: '',                   // optional free-form note
  //   topics: [''],               // each must match a `researchInterests` keyword
  // },
  // ─────────────────────────────────────────────────────────────
];

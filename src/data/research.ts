import type { ItemLink, ResearchProject } from "./types";

/**
 * ✏️  EDIT ME.
 *
 * This drives the research hub at the top of the page — the most important
 * part of the site for researcher outreach and scholarship applications.
 *
 * There are four things to fill in below:
 *   1. researchInterests   — the keywords strip at the top
 *   2. research            — your project(s), in detail
 *   3. researchProfiles    — Google Scholar / ORCID / ResearchGate etc.
 *   4. researchCollaboration — the "open to collaboration" call to action
 *
 * Publications live in `src/data/publications.ts`.
 */

/** A short strip of your research areas, shown under the section heading. */
export const researchInterests: string[] = [
  "Machine learning",
  "Artificial Intelligence",
  "NLP",
  "Large language models",
  "Bangla NLP",
  "Computer vision",
  "Multimodal learning",
  "Misinformation detection",
  "Cybersecurity",
  "IoT security",
];

/** Profile links shown at the end of the research section. Delete any you don't have. */
export const researchProfiles: ItemLink[] = [
  // { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=YOUR_ID' },
  { label: "ORCID", url: "https://orcid.org/0009-0006-3074-5806" },
  {
    label: "ResearchGate",
    url: "https://www.researchgate.net/profile/Saad-Al-Mahmud",
  },
  // { label: 'arXiv', url: 'https://arxiv.org/a/yourname' },
  // { label: 'Semantic Scholar', url: 'https://www.semanticscholar.org/author/0000000' },
];

/**
 * The collaboration call to action.
 * Set `open: false` to hide it entirely.
 */
export const researchCollaboration = {
  open: true,
  heading: "Open to collaboration",
  blurb:
    "Interested in research, collaboration or simply exchanging ideas? I'd be happy to connect. Feel free to reach out via email.",
};

/**
 * Your research projects. The order here is the order on the page.
 * Copy the TEMPLATE block at the bottom to add another.
 */
export const research: ResearchProject[] = [
  {
    title:
      "BanglaFakeCard: An OCR-Annotated Corpus of Authentic and Fabricated Bengali News Photocards",
    highlight:
      "A 3,962-item dataset of real and fabricated Bengali news photocards, with image and text benchmarks for misinformation research.",
    summary:
      "BanglaFakeCard is a dataset of 3,962 Bengali news photocards containing authentic and fabricated content. Developed as part of an academic project, the dataset supports research in Bengali natural language processing, misinformation detection, computer vision and multimodal analysis. The work includes dataset collection, annotation, metadata preparation, text and image benchmarking, documentation and consideration of provenance, licensing, reproducibility and responsible data sharing.",
    // question:
    //   "Do sampling-based graph embedding methods maintain link-prediction accuracy at scale, or does the approximation cost grow faster than the memory savings?",
    role: "",
    lab: "",
    // advisor: "Prof. [Name]",
    period: "2026 – present",
    status: "Published Dataset",
    contribution: [
      // "My main role was building the annotation and fine-tuning pipeline.",
      // "Built the image and text benchmarks on the dataset.",
      // "I also contributed in inspection and writing",
      // "Ran the ablation sweep across graph sizes; currently drafting the write-up for an undergraduate research symposium.",
    ],
    // methods: [
    //   "Python",
    //   "PyTorch Geometric",
    //   "NumPy",
    //   "Slurm",
    //   "Node2Vec",
    //   "GraphSAGE",
    // ],
    // findings: [
    //   "Reduced peak training memory by ~35% with comparable link-prediction scores on the two larger datasets.",
    //   "Accuracy degradation appears past ~2M nodes, which is earlier than the baseline paper reports.",
    //   "Sampling rate, not embedding dimension, dominated the memory/accuracy trade-off in every run.",
    // ],
    keywords: [
      "News Photocard",
      "Bangla NLP",
      "Low resource Language",
      "Multimodal benchmark",
    ],
    links: [
      // { label: "Poster (PDF)", url: "/research-poster.pdf" },
      // { label: "Code", url: "https://github.com/yourhandle/graph-scale" },
      { label: "DOI", url: "https://doi.org/10.7910/DVN/W8K5BE" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy this block, paste above and fill it in:
  //
  // {
  //   title: '',
  //   highlight: '',        // one short line shown above the fold
  //   summary: '',          // full description, revealed by the Details button
  //   question: '',
  //   role: '',
  //   lab: '',
  //   advisor: '',
  //   period: '2025',
  //   status: 'In progress',
  //   contribution: ['', ''],
  //   methods: [''],
  //   findings: [''],
  //   keywords: [''],
  //   links: [{ label: 'Preprint', url: '' }],
  // },
  // ─────────────────────────────────────────────────────────────
];

import type { CurrentWork } from "./types";

/**
 * ✏️  EDIT ME.
 *
 * "Currently working on" — a small section shown just before Projects.
 * Add one object per thing you're actively building or writing. Keep each
 * description to a sentence or two; the section is meant to be a snapshot,
 * not a full case study.
 *
 * The section (and its nav link) stays hidden while this array is empty.
 */
export const currentWork: CurrentWork[] = [
  {
    title: "BanglaFakeCard",
    description:
      "Continuing work on the BanglaFakeCard corpus: maintaining the dataset and building image/text benchmarks for multimodal Bengali misinformation detection.",
    status: "Ongoing",
    period: "2026 – present",
    tags: ["Multimodal learning", "Bangla NLP", "Computer vision"],
    link: { label: "View research", url: "#research" },
  },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy this block, paste above and fill it in:
  //
  // {
  //   title: 'Project name',
  //   description:
  //     'What you are building, the problem it addresses and where it is headed.',
  //   status: 'In progress',            // optional
  //   period: 'Since Nov 2026',         // optional
  //   tags: ['Python', 'NLP'],          // optional
  //   link: { label: 'GitHub', url: 'https://github.com/…' }, // optional
  // },
  // ─────────────────────────────────────────────────────────────
];

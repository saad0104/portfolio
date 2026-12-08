import type { Education } from "./types";

/**
 * ✏️  EDIT ME.
 * Newest first. Only include GPA if it's strong.
 */
export const education: Education[] = [
  {
    degree: "BSc(Eng.) in Computer Science and Engineering",
    school: "University of Chittagong",
    period: "Expected October 2027",
    // gpa: '3.59 / 4.00',
    // Cumulative assumes equal credit hours per semester:
    // (3.53 × 5 + 3.91) / 6 = 3.59.
    results: [
      { label: "Cumulative GPA (6 semesters)", value: "3.59 / 4.00" },
      { label: "Most recent semester", value: "3.91 / 4.00" },
    ],
    // details: [
    //   'Relevant coursework: Data Structures & Algorithms, Operating Systems, Databases, Machine Learning, Computer Networks.',
    // ],
  },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy and fill in:
  //
  // {
  //   degree: '',
  //   school: '',
  //   period: '',
  //   gpa: '',
  //   details: [''],
  // },
  // ─────────────────────────────────────────────────────────────
];

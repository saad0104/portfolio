import type { Certification } from "./types";

/**
 * ✏️  EDIT ME.
 * Courses and certifications. Keep these compact — they're supporting evidence,
 * not the headline. Newest first reads best.
 *
 * Tip: drop weak/trivial certs. A "Python basics" cert next to a CS degree
 * works against you more than for you.
 */
export const certifications: Certification[] = [
  {
    name: "Python",
    issuer: "Kaggle",
    date: "June 2025",
    credentialUrl: "https://www.kaggle.com/learn/certification/saad0104/python",
    tags: ["Python"],
  },
  {
    name: "Data Cleaning",
    issuer: "Kaggle",
    date: "July 2025",
    credentialUrl:
      "https://www.kaggle.com/learn/certification/saad0104/data-cleaning",
    tags: ["Data handling"],
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "November 2025",
    credentialUrl:
      "https://www.netacad.com/certificates/?issuanceId=6f39d686-6713-43bc-8247-2ccd297d5ca3",
    tags: ["Cybersecurity"],
  },
  {
    name: "Cybersecurity & Digital Defense",
    issuer: "Mission Hacker Bangladesh",
    date: "May 2026",
    credentialUrl: "",
    tags: ["Cybersecurity"],
  },
  {
    name: "Understanding Machine Learning",
    issuer: "DataCamp",
    date: "May 2026",
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/course/a0aa2d717dc6fd7b14132adea482e784a01c11e3",
    tags: ["Machine Learning"],
  },
  {
    name: "Natural Language Processing (NLP) in Python",
    issuer: "DataCamp",
    date: "August 2026",
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/course/cf5c4bc6949e7cca4acad9a69594822fc945e67f",
    tags: ["NLP"],
  },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy and fill in:
  //
  // {
  //   name: '',
  //   issuer: '',
  //   date: '2025',
  //   credentialUrl: '',
  //   tags: [''],
  // },
  // ─────────────────────────────────────────────────────────────
];

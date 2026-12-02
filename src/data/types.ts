/**
 * Shared types for all content on the site.
 * You normally don't need to edit this file — it just describes the
 * shape of the data in the other files in `src/data/`.
 */

export interface Link {
  /** Text shown on the button/link, e.g. "GitHub". */
  label: string;
  /** Full URL, e.g. "https://github.com/you". */
  url: string;
}

export interface SiteInfo {
  name: string;
  /** Optional handle/username, e.g. "saad". */
  handle?: string;
  /** Portrait shown beside your name in the hero. Put a photo in `public/images/`. */
  avatar?: string;
  /** One-line pitch shown in the hero. Keep it short. */
  tagline: string;
  /** Degree shown in the hero, e.g. "BSc(Eng.) in Computer Science and Engineering". */
  degree?: string;
  /** University shown in the hero. */
  university?: string;
  location?: string;
  /** Optional availability pill, e.g. "Open to internships". Delete to hide. */
  availability?: string;
  /** Paragraphs for the About section. One string per paragraph. */
  about: string[];
  email: string;
  /** Path to a PDF placed in `public/`, e.g. "/resume.pdf". */
  resumeUrl?: string;
  /** Buttons shown in the hero. */
  links: Link[];
  meta: {
    /** Browser tab title. */
    title: string;
    /** Description used by search engines and link previews. */
    description: string;
  };
}

export interface ItemLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  /** One-line summary (shows on the card). */
  summary: string;
  /** Featured projects render first, in larger cards. */
  featured?: boolean;
  /** Free text, e.g. "2025" or "Spring 2025". */
  period: string;
  /** e.g. "Course project", "Personal", "Hackathon", "Research". */
  category: string;
  /** Tech tags shown as pills. */
  tech: string[];
  /** 2–3 short bullets: problem, what you did, result. */
  highlights: string[];
  /** Repo / live demo / video links. */
  links?: ItemLink[];
  /** Optional image in `public/images/...`, e.g. "/images/project-1.png". */
  image?: string;
}

export interface ResearchProject {
  title: string;
  /** One short line shown above the fold — the takeaway a skimmer reads. */
  highlight?: string;
  /** Full description of the work, hidden behind the Details button. */
  summary: string;
  /** The research question, in one sentence. Rendered as a callout. */
  question?: string;
  /** Your role, e.g. "Undergraduate Research Assistant". */
  role: string;
  /** Lab / group name. */
  lab: string;
  /** Advisor / supervisor, e.g. "Prof. Jane Doe". */
  advisor?: string;
  period: string;
  /** e.g. "In progress", "Published", "Under review", "Preprint". */
  status?: string;
  /** What YOU specifically did. The most important block for reviewers. */
  contribution: string[];
  /** Methods, tools and data used. */
  methods?: string[];
  /** Results / findings so far, with numbers if you have them. */
  findings?: string[];
  /** Topic keywords for this project. */
  keywords?: string[];
  links?: ItemLink[];
}

/** A paper, preprint, poster or other formal research output. */
export interface Publication {
  title: string;
  /** Authors in order. Your own name is emphasised via `selfAliases`. */
  authors: string[];
  /** Journal, conference, workshop or server, e.g. "arXiv" or "NeurIPS Workshop". */
  venue: string;
  year: string;
  /** e.g. "Journal article", "Conference paper", "Preprint", "Poster". */
  type: string;
  /**
   * Broad platform used for the filter tabs: "Journal", "Conference",
   * "Preprint", "Poster", "Talk", "Dataset", "Manuscript". Falls back to `type`.
   */
  platform?: string;
  /** e.g. "Published", "Under review", "Preprint". */
  status?: string;
  /**
   * Topic keywords for this output. Each entry is matched (case-insensitively)
   * against `researchInterests` and rendered with that exact spelling, so the
   * notes here always agree with the research interest strip.
   */
  topics?: string[];
  doi?: string;
  url?: string;
  pdfUrl?: string;
  codeUrl?: string;
  /** Dataset released with the paper, e.g. a Dataverse DOI URL. */
  datasetUrl?: string;
  /** Optional extra note, e.g. "Best poster award". */
  note?: string;
}

export interface Competition {
  name: string;
  /** e.g. "2nd place", "Finalist", "Top 5%". */
  placement?: string;
  /** e.g. "2025" or "March 2025". */
  period: string;
  /** Host / organizer. */
  organizer?: string;
  /** One or two sentences about what happened. */
  details: string;
  link?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** e.g. "2025" or "Jan 2025". */
  date: string;
  credentialUrl?: string;
  /** Optional topic tag(s) for grouping/filtering later. */
  tags?: string[];
}

export interface SkillGroup {
  title: string;
  /** Only list things you could talk about in an interview. */
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  /** Optional bullets: coursework, honours, activities. */
  details?: string[];
  /** Only include if strong, e.g. "3.8 / 4.0". */
  gpa?: string;
  /** Optional GPA/result pairs rendered with the value in bold. */
  results?: EducationResult[];
}

/** A labelled result in the education section, e.g. cumulative GPA. */
export interface EducationResult {
  label: string;
  value: string;
}

/** A project or piece of work that is currently in progress. */
export interface CurrentWork {
  title: string;
  /** One to three sentences on what you're building and why. */
  description: string;
  /** Optional short status, e.g. "In progress", "Writing up". */
  status?: string;
  /** Optional time label, e.g. "Since Nov 2026". */
  period?: string;
  /** Topic or tech pills. */
  tags?: string[];
  /** Optional link, e.g. a repo or write-up. */
  link?: ItemLink;
}

/** A photo shown in the "Outside academia" section. */
export interface OutsidePhoto {
  /** Path in `public/`, e.g. "/images/football.jpg". */
  src: string;
  /** Describe the photo for screen readers. */
  alt: string;
  /** Optional caption shown under the photo. */
  caption?: string;
}

/** One fold-out interest in the "Outside academia" section. */
export interface OutsideItem {
  title: string;
  /** One-line teaser shown while the item is folded. */
  summary?: string;
  /** Paragraph shown when the item is expanded. */
  paragraph: string;
  /** Optional photo shown in the expanded panel. */
  image?: OutsidePhoto;
  /** Optional links, e.g. a Behance profile. */
  links?: ItemLink[];
}

/** A blog post / article, either pulled from the Medium feed or set by hand. */
export interface Article {
  title: string;
  url: string;
  /** ISO date, e.g. "2025-09-12". */
  date: string;
  /** One-line summary. */
  summary?: string;
  /** e.g. "6 min read". */
  readingTime?: string;
  /** Topic tags. */
  tags?: string[];
}

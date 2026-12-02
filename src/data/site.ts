import type { SiteInfo } from "./types";

/**
 * ✏️  EDIT ME.
 * Your name, pitch, links and the words in the hero / about / contact sections.
 */
export const site: SiteInfo = {
  name: "Saad Al Mahmud",

  handle: "yourhandle",

  // Portrait shown beside your name in the hero.
  // Options:
  //   - Add a photo to public/images/ and set this to '/images/me.jpg'
  //   - Leave it as '' to show a placeholder with your initials
  avatar: "/images/me.jpg",

  // One line. What you do + what you're into / looking for.
  tagline:
    "Computer Science undergraduate working on NLP, computer vision and applied machine learning for misinformation and cybersecurity.",

  degree: "BSc(Eng.) in Computer Science and Engineering",
  university: "University of Chittagong",

  location: "Chittagong, Bangladesh",

  // Shown as a small pill above your name. Set to '' to hide it.
  availability: "Open to research opportunities",

  // Each string is its own paragraph. 2–4 sentences total is plenty.
  about: [
    "I am a Computer Science undergraduate at the University of Chittagong, expected to graduate in October 2027. I enjoy untangling hard problems, building tools and working with data.",
    "Lately I have been working on computer vision, Bangla NLP and edge IoT. Outside of coursework, I like to spend my free time on sports and movies.",
    "I am currently looking for internships and research opportunities.",
  ],

  email: "contact@saadalmahmud.me",

  // Drop a PDF named resume.pdf into `public/`, then set this to '/resume.pdf'.
  // Left empty so the site doesn't show a download button that 404s.
  resumeUrl: "",

  // Buttons shown in the hero. Add/remove freely.
  links: [
    { label: "GitHub", url: "https://github.com/saad0104" },
    { label: "LinkedIn", url: "https://linkedin.com/in/saad0104" },
    { label: "Email", url: "mailto:contact@saadalmahmud.me" },
  ],

  meta: {
    title: "Saad Al Mahmud — Machine Learning, NLP & Cybersecurity",
    description:
      "Computer Science undergraduate at the University of Chittagong. Research on NLP, multimodal misinformation detection, large language models and cybersecurity.",
  },
};

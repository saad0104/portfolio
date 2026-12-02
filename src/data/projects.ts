import type { Project } from "./types";

/**
 * ✏️  EDIT ME.
 *
 * HOW TO ADD A PROJECT
 * --------------------
 * Copy one of the objects below, paste it into the array and edit the fields.
 * Nothing else needs to change — the site renders however many you add.
 *
 * TIPS
 *  - Curate: 4–6 strong projects beats 15 weak ones.
 *  - `featured: true` puts it in the big "Featured" cards near the top.
 *  - Keep `highlights` to problem → your approach → result, with numbers if you have them.
 *  - Drop a screenshot in `public/images/` and set `image: '/images/whatever.png'`.
 *    Leave `image` out entirely and the card renders without one (the default).
 */
export const projects: Project[] = [
  {
    title: "ThreatGPT",
    summary:
      "An LLM-assisted cyber-threat intelligence system that turns raw threat reports into structured, source-attributed alerts.",
    featured: true,
    period: "2026",
    category: "Capstone · Group project",
    tech: ["Python", "Flask", "React", "Tailwind", "SQLite", "LLM APIs"],
    highlights: [
      "Built the pipeline end to end — Flask API, multi-provider LLM extraction, IoC parsing and a React dashboard.",
      // TODO: evaluation numbers removed — re-add here once updated figures arrive.
      // 'Scored 0.78 macro F1 on threat classification and 1.00 on IoC extraction against a 20-document human-reviewed set.',
    ],
    // TODO: links hidden until you send the updated details.
    // links: [],
    links: [
      { label: "Live demo", url: "https://threatgptcsecu.netlify.app/#/" },
    ],
  },
  {
    title: "DBMS ETL Project",
    summary:
      "A Django web app for data cleaning, functional-dependency discovery, normalization and ERD generation.",
    featured: true,
    period: "2026",
    category: "DBMS Lab · Group project",
    tech: ["Django", "Python", "Pandas", "Graphviz", "Docker", "REST API"],
    highlights: [
      "Cleans datasets, finds functional dependencies, normalizes through 1NF–BCNF and auto-generates ER diagrams.",
      "Ships a web interface and a REST API, backed by Pandas, NumPy and Graphviz.",
      "Containerized with Docker and published to Docker Hub — 293 pulls.",
    ],
    links: [
      {
        label: "Docker Hub",
        url: "https://hub.docker.com/r/emon4075/dbms-etl-project",
      },
    ],
  },
  {
    title: "ShapeView",
    summary:
      "A browser-based shapefile viewer for visualising and exploring spatial data.",
    featured: true,
    period: "2026",
    category: "GIS Lab · Group project",
    tech: ["React", "Leaflet", "WebGIS", "Shapefile", "Netlify"],
    highlights: [
      "Built ShapeView, a shapefile viewer with layer customization, attribute inspection, measurement tools and data export.",
      "Parses shapefiles entirely client-side — files are never uploaded anywhere.",
      "Collected GPS data around the Shuttle Train Station and converted it to an ESRI shapefile as the test dataset.",
    ],
    links: [
      { label: "Live demo", url: "https://shape-view-csecu.netlify.app/" },
    ],
  },
  {
    title: "Smart Blind Stick",
    summary:
      "A low-cost Arduino device that warns visually impaired users of obstacles ahead.",
    featured: true,
    period: "July 2025",
    category: "Course project · IoT",
    tech: ["C++", "Arduino Uno R3", "HC-SR04", "Embedded systems"],
    highlights: [
      "Detects obstacles and ground pits from 2–200 cm.",
      "Four proximity zones drive a buzzer and LED that intensify with distance.",
      "±2 cm accuracy and under 100 ms response.",
    ],
    links: [
      { label: "Repo", url: "https://github.com/saad0104/Smart_Blind_Stick" },
      // {
      //   label: "Report",
      //   url: "https://github.com/saad0104/Smart_Blind_Stick/blob/main/report/main.tex",
      // },
    ],
  },
  {
    title: "Pomodoro 2.0",
    summary:
      "A frameless, always-on-top focus timer that sits in the corner of your screen.",
    featured: false,
    period: "2026",
    category: "Personal project",
    tech: ["Python", "tkinter", "Linux"],
    highlights: [
      'Pins to the top-left corner as a frameless, always-on-top 2" × 1.5" window — visible without switching tabs.',
      "Runs the full 25 → 5 → 25 → 10 → 25 → 5 → 25 cycle with drift-free wall-clock timing and a session counter.",
      "End-of-phase: beep, blank window with RGB color cycling",
    ],
    links: [{ label: "Repo", url: "https://github.com/saad0104/Pomodoro-2.0" }],
  },

  // ─────────────────────────────────────────────────────────────
  // TEMPLATE — copy this block, paste above and fill it in:
  //
  // {
  //   title: '',
  //   summary: '',
  //   featured: false,
  //   period: '2025',
  //   category: 'Course project',
  //   tech: ['', ''],
  //   highlights: ['', '', ''],
  //   links: [{ label: 'Repo', url: '' }],
  //   // image: '/images/name.png',
  // },
  // ─────────────────────────────────────────────────────────────
];

import type { OutsideItem } from "./types";

/**
 * ✏️  EDIT ME.
 *
 * "Outside academia" — the personal section shown just before Contact.
 * Each item is folded by default; clicking it reveals the paragraph, an
 * optional photo and any links.
 *
 * Add a photo by dropping it in `public/images/` and setting `image`.
 * Add links (e.g. Behance) with the `links` array.
 */
export const outsideItems: OutsideItem[] = [
  {
    title: "Football",
    summary: "Playing, watching and the occasional muddy pitch.",
    paragraph:
      "Football has always been more than just a sport to me. I enjoy playing the game as much as watching it, exploring tactics, analysing matches and appreciating the little details that make football fascinating.",
    image: {
      src: "/images/IMG_5760.jpg",
      alt: "Saad playing football on a muddy pitch",
      caption: "Football, mud and all.",
    },
  },
  {
    title: "Design",
    summary: "Posters, interfaces and clean typography.",
    paragraph:
      "I enjoy exploring the creative side of things through graphic design. Over time, I have worked on visual materials for my community, including posters and promotional designs for events and activities.",
    image: {
      src: "/images/design.jpg",
      alt: "Poster design with large Bengali typography in red on a yellow background",
      caption: "A poster for my batch event.",
    },
    links: [{ label: "Behance", url: "https://www.behance.net/saadalmahmud" }],
  },
  {
    title: "Community events",
    summary: "Planning, promotion and the on-the-day logistics.",
    paragraph:
      "I love bringing people together. Being involved in community activities, arranging events and managing the little details behind them has given me opportunities to collaborate, take responsibility and create memorable experiences with others.",
    image: {
      src: "/images/community.jpg",
      alt: "Group photo of students in front of the Faculty of Engineering building",
      caption: "CSECU Grand BBQ 2026",
    },
  },
];

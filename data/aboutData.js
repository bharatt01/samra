// Content for the About page components. Edit wording and add media here.
// The stats and the checklist come from your data/site.js (aboutStats, aboutPoints),
// and the company name and tagline from `company`.
//
// MEDIA: put files in /public and use paths that start with "/". Leave null for a placeholder.
//   { type: "image", src: "/images/about/hero.jpg", alt: "Samra team on site" }
//   { type: "video", src: "/videos/about.mp4", poster: "/images/about/hero.jpg", alt: "..." }

export const about = {
  heroMedia: null,
  introMedia: null,

  // EDIT: replace with your own story if you like. This only restates what your site already says.
  heroText:
    "A design and build team for homes and offices, from the first space plan to the day we hand over the keys.",
  introHeading: "One team, from the first plan to handover.",
  introParagraphs: [
    "Samra Constructions works across interior designing, renovation and architecture. We take on single rooms, whole homes, offices and buildings.",
    "Our team handles coordination, site supervision, scheduling and installation, so you deal with one team from start to finish.",
  ],

  // Taken from the wording already used on your Services and Process sections
  principlesHeading: "How we think about every project.",
  principles: [
    {
      title: "Plan before we build",
      text: "Every project starts with space planning and a clear list of what you need.",
    },
    {
      title: "One team, start to finish",
      text: "Design, site supervision, scheduling and installation are handled by the same team.",
    },
    {
      title: "Detail in every corner",
      text: "We work out each part of the space, taking in every requirement and concern you bring.",
    },
    {
      title: "Handed over ready to use",
      text: "The project is completed and turned over to you, ready to move into.",
    },
  ],

  // EDIT: add real names, roles and photos. Leave `media` null for a placeholder portrait.
  teamHeading: "The people behind your project.",
  team: [
    { name: "Team member name", role: "Role", media: null },
    { name: "Team member name", role: "Role", media: null },
    { name: "Team member name", role: "Role", media: null },
    { name: "Team member name", role: "Role", media: null },
  ],

  ctaHeading: "Have a space in mind? Let's plan it together.",
};
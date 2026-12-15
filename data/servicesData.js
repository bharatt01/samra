// Shared by ServicesTabs and ServicesBento. Edit the wording and add media here, once.
//
// MEDIA: set `media` on any service to show a picture or a video in its slot.
// Put files in /public and use paths that start with "/". Leave null to show a placeholder.
//
//   media: { type: "image", src: "/images/services/interior.jpg", alt: "Drawing room with a curved cream sofa" }
//   media: { type: "video", src: "/videos/interior.mp4", poster: "/images/services/interior.jpg", alt: "Walkthrough of a finished home" }
//
// Videos play muted and looped, which is what browsers allow without a click.

export const services = [
  {
    id: "interior",
    title: "Interior designing",
    tagline: "Residential and commercial",
    text: "Every project starts with space planning and a clear list of what you need. From there we design interiors that suit the way you live or run your business.",
    points: [
      "Drawing room",
      "Dining room",
      "Bedroom",
      "Bathroom",
      "Terrace and landscape",
      "Facade and exterior",
    ],
    quote: "interior designing",
    media: null,
  },
  {
    id: "renovation",
    title: "Renovation",
    tagline: "Homes and offices",
    text: "We work with architects, builders and contractors so every renovation is planned properly and finished to a high standard, with interior design built in.",
    points: [
      "Home renovation",
      "Office renovation",
      "Interior design alongside the renovation",
      "Coordination with architects, builders and contractors",
    ],
    quote: "renovation",
    media: null,
  },
  {
    id: "architecture",
    title: "Architecture",
    tagline: "Design consultancy and developers",
    text: "We design the structure and the interiors together as one package, so you deal with a single team from the first plan to project turnover.",
    points: [
      "Space planning and structural design",
      "Build and installation",
      "Finishes, furnishing and fixtures",
      "Scheduling and design management",
      "Procurement and project turnover",
    ],
    quote: "architecture",
    media: null,
  },
  {
    id: "collaboration",
    title: "Collaboration",
    tagline: "Joint development projects",
    text: "For partners who want to develop a property with us. We handle the project from the first study through to completion.",
    points: [
      "Study the project",
      "Prepare the legal documents",
      "Plan and design every part of the property",
      "Get permissions from the authorities",
    ],
    numbered: true, // these points are a real sequence, so they are numbered
    quote: "a joint project",
    media: null,
  },
];
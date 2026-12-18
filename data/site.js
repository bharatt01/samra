// Single place to edit all website content.
// Replace placeholder phone / email / address with Samra's real details.

export const company = {
  name: "Samra Constructions",
  tagline: "Interior Design · Renovation · Architecture",
  phone: "+91 73032 25762",          // still used by other components
  phoneHref: "tel:+917303225762",
  phones: [
    { label: "+91 73032 25762", href: "tel:+917303225762" },
    { label: "+91 98182 66693", href: "tel:+919818266693" },
  ],
  whatsappHref: "https://wa.me/917303225762",
  email: "samraconstructions@gmail.com",
  address: "A-3/314, 2nd Floor, Paschim Vihar (Opp. Jwalaheri Petrol Pump), New Delhi - 110063",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
export const heroStats = [
  { value: "250+", label: "Projects Delivered" },
  { value: "12+", label: "Years of Experience" },
  { value: "98%", label: "Happy Clients" },
];
export const services = [
  {
    title: "Interior designing",
    tagline: "Residential and commercial",
    text: "Every project starts with space planning and a clear list of what you need. From there we design interiors that suit the way you live or run your business.",
    points: [
      "Drawing room interiors",
      "Dining room interiors",
      "Bedroom interiors",
      "Bathroom interiors",
      "Terrace and landscape design",
      "Facade and exterior design",
    ],
  },
  {
    title: "Renovation",
    tagline: "Homes and offices",
    text: "We work with architects, builders and contractors so every renovation is planned properly and finished to a high standard. Interior design is part of the job, which helps you avoid common mistakes and costly rework.",
    points: [
      "Home renovation",
      "Office renovation",
      "Interior design alongside the renovation",
      "Coordination with architects, builders and contractors",
    ],
  },
  {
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
  },
  {
    title: "Collaboration",
    tagline: "Joint development projects",
    text: "For partners who want to develop a property with us. We handle the project from the first study through to completion.",
    points: [
      "Project study",
      "Legal documents",
      "Planning and design of every part of the property",
      "Permissions from the authorities",
    ],
  },
];

export const aboutPoints = [
  "Design and build under one roof",
  "Transparent pricing with detailed quotations",
  "Quality materials and skilled site teams",
  "On-time delivery with regular progress updates",
];

export const aboutStats = [
  { value: "100+", label: "Projects" },
  { value: "9+", label: "Years" },
  { value: "40+", label: "Team Members" },
  { value: "7+", label: "Cities Served" },
];

// Put real photos in /public/images and update the `image` paths.
export const projectCategories = ["All", "Interior", "Renovation", "Architecture"];

export const projects = [
  { id: 1, title: "Modern Luxury Villa", category: "Interior", location: "Faridabad", image: "/images/project-1.jpg" },
  { id: 2, title: "Contemporary Apartment Makeover", category: "Renovation", location: "Gurugram", image: "/images/project-2.jpg" },
  { id: 3, title: "Corporate Office Space", category: "Interior", location: "Noida", image: "/images/project-3.jpg" },
  { id: 4, title: "Elevation Redesign", category: "Architecture", location: "Delhi", image: "/images/project-4.jpg" },
  { id: 5, title: "Heritage Home Restoration", category: "Renovation", location: "Faridabad", image: "/images/project-5.jpg" },
  { id: 6, title: "Boutique Retail Store", category: "Architecture", location: "Gurugram", image: "/images/project-6.jpg" },
];

export const process = [
  { step: "01", title: "Consultation", text: "We visit the site, understand your needs, budget and timeline." },
  { step: "02", title: "Design & Quote", text: "Concepts, 3D views and a clear itemised quotation for approval." },
  { step: "03", title: "Execution", text: "Our site team builds with weekly updates and quality checks." },
  { step: "04", title: "Handover", text: "Final walkthrough, snag fixes and a space ready to move into." },
];

export const testimonials = [
  {
    name: "Rohit Sharma",
    role: "Homeowner, Faridabad",
    text: "Samra transformed our old flat into something we are proud to show people. The team was professional and finished right on schedule.",
  },
  {
    name: "Priya Malhotra",
    role: "Business Owner, Gurugram",
    text: "From design to execution, everything was handled smoothly. Our new office looks premium and the budget stayed under control.",
  },
  {
    name: "Anil Verma",
    role: "Villa Owner, Noida",
    text: "Great attention to detail. They listened to what we wanted and improved on it. I would recommend Samra to anyone.",
  },
];

export const footerLinks = {
  services: ["Interior Design", "Renovation", "Architecture", "Turnkey Construction"],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Our Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
};

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

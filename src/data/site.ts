/** Public CV, served from /public. */
export const CV_URL = "/Akram_Said_Seghir_CV.pdf";
export const EMAIL = "akramsaidseghir26@gmail.com";

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/saidseghirakram" },
  { label: "LinkedIn", href: "https://linkedin.com/in/akram-saidseghir/" },
  { label: "Instagram", href: "https://instagram.com/akram4dev" },
];

export const SKILLS = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "GSAP",
      "Three.js",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "REST API", "MongoDB", "PostgreSQL", "Firebase", "Supabase"],
  },
  { label: "Mobile", items: ["React Native", "Expo"] },
  { label: "AI", items: ["Python", "TensorFlow", "scikit-learn", "LLM integration"] },
  { label: "Tools", items: ["Git", "Docker", "Figma", "Vercel"] },
];

/** from / to are decimal years; an open role has no `to`. */
export const TIMELINE = [
  {
    from: 2025.76,
    to: 2026.88,
    date: "Oct 2025 – Nov 2026",
    role: "Frontend Lead",
    place: "Fennec Booking",
    body: "Led the frontend of a travel super-app for 13 months, from first commit to 15K+ downloads on iOS and Android. Built 8+ product lines (flights, hotels, e-visa, wallet, AI assistant) with multilingual RTL support.",
  },
  {
    from: 2023.7,
    to: 2025.55,
    date: "2023 – Jul 2025",
    role: "Master's in Software Engineering",
    place: "Yahia Fares University, Médéa",
    body: "Ranked 1st in class. Diploma recognised under an international agreement. Final-year project: an AI-powered psychology platform for mental health professionals.",
  },
  {
    from: 2023.2,
    date: "2023 – Present",
    role: "Founder, Lead Organiser",
    place: "Techverse",
    body: "Built a developer community in Algeria from scratch. I organise workshops, mentor junior engineers and run events that connect tech talent across the region.",
  },
  {
    from: 2022.7,
    date: "2022 – Present",
    role: "Freelance Software Engineer",
    place: "Remote",
    body: "Shipped full-stack web and mobile products for clients across MENA and Europe, with React, React Native, Node.js and AI integrations.",
  },
  {
    from: 2020.7,
    to: 2023.46,
    date: "2020 – Jun 2023",
    role: "Bachelor in System Information",
    place: "Yahia Fares University, Médéa",
    body: "Foundations in algorithms, data structures and software systems. Graduated with distinction and moved straight into freelance and community work.",
  },
];

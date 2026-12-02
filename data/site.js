// =====================================================================
//  EVERYTHING YOU MAY WANT TO EDIT LIVES IN THIS FILE.
//  Items marked "EDIT ME" are placeholders — replace them with your own details.
// =====================================================================

export const site = {
  name: "Diamond",
  brand: "DIAMOND'S DEV",
  tagline: "WEB DEVELOPER",
  ownerName: "Jerry", // used in the footer and the email template
  // The line in the hero types through these, one after another
  roles: ["Creative Web Developer", "React & Next.js Developer", "UI / Web Designer"],
  email: "jerryedwin246@gmail.com",
  phone: "+2348065792143",
  whatsapp: "https://wa.me/2349057334015",
  location: "Nigeria", // EDIT ME (e.g. "Lagos, Nigeria")
  availability: "Available for new projects",
};

// Social icons. Use "#" for any you don't have yet — or put your real link.
export const socials = [
  { name: "GitHub", href: "#", icon: "github" }, // EDIT ME
  { name: "X", href: "#", icon: "x" }, // EDIT ME
  { name: "Facebook", href: "#", icon: "facebook" }, // EDIT ME
  { name: "Instagram", href: "#", icon: "instagram" }, // EDIT ME
  { name: "LinkedIn", href: "#", icon: "linkedin" }, // EDIT ME
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

// Numbers on the home page count up when they scroll into view
export const stats = [
  { value: 4, suffix: "+", label: "Projects built" },
  { value: 6, suffix: "", label: "Core technologies" },
  { value: 100, suffix: "%", label: "Responsive on every screen" },
];

// The scrolling ticker under the hero
export const marquee = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Responsive Design",
  "UI Design",
  "Fast Websites",
];

// About page facts
export const aboutInfo = [
  { label: "Based in", value: site.location },
  { label: "Languages", value: "English" }, // EDIT ME
  { label: "Focus", value: "Web development & design" },
  { label: "Status", value: "Open to freelance & projects" },
  { label: "Email", value: site.email },
  { label: "Phone", value: site.phone },
];

// Skills — "level" is 1 to 5 dots. EDIT ME to be honest about where you are.
export const skills = [
  { name: "HTML & Semantic Markup", level: 5 },
  { name: "CSS & Responsive Design", level: 4 },
  { name: "JavaScript (ES6+)", level: 4 },
  { name: "React", level: 3 },
  { name: "Next.js", level: 3 },
  { name: "Web & UI Design", level: 4 },
];

// How you work with clients (shown on the About page)
export const process = [
  { title: "Discover", text: "We talk through your goals, audience and what the website must achieve." },
  { title: "Design", text: "I shape a clean, modern layout that fits your brand and works on every screen." },
  { title: "Build", text: "I turn the design into a fast, responsive website with clean, tidy code." },
  { title: "Launch", text: "We test everything, go live, and I stay around for fixes and improvements." },
];

// Resume page — EDIT ME
export const education = [
  {
    period: "Add years",
    title: "Your Course / Certificate",
    place: "Your School or Training Provider",
    text: "Add a line about what you studied or learned.",
  },
];

export const experience = [
  {
    period: "2025 — Present",
    title: "Freelance Web Developer",
    place: "Self-employed",
    text: "Designing and building responsive websites and web interfaces, from business sites to finance and banking concepts.",
  },
];

export const services = [
  {
    title: "Web Development",
    text: "Fast, modern websites built with HTML, CSS, JavaScript, React and Next.js.",
  },
  {
    title: "UI / Web Design",
    text: "Clean, attractive interfaces that are simple to use and look great on every screen.",
  },
  {
    title: "Responsive Websites",
    text: "Layouts that adapt perfectly to phones, tablets and desktops.",
  },
  {
    title: "Business Websites",
    text: "Professional sites that present your services and help customers reach you.",
  },
  {
    title: "Portfolio Websites",
    text: "Personal sites that showcase your work and help you get noticed.",
  },
  {
    title: "Fixes & Improvements",
    text: "Bug fixes, redesigns and speed improvements for an existing website.",
  },
];

export const projects = [
  {
    image: "/images/pocket-ledger.png",
    imageAlt: "Pocket Ledger landing page screenshot",
    title: "Pocket Ledger",
    description:
      "A personal finance landing page with a dark, modern design, a live-style dashboard preview and a clear call to action.",
    tags: ["Next.js", "React", "Responsive UI"],
    href: "https://project-three-neon-14.vercel.app/",
  },
  {
    emoji: "🌐",
    title: "Personal Portfolio",
    description:
      "A personal website showcasing my skills, background and web development projects.",
    tags: ["Next.js", "React", "CSS"],
    href: "#",
  },
  {
    emoji: "📱",
    title: "Banking Website",
    description:
      "A banking website interface concept with a modern and responsive design.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "#",
  },
  {
    emoji: "🖥️",
    title: "Business Website",
    description:
      "A clean business website concept designed to display services and information.",
    tags: ["HTML", "CSS", "Responsive"],
    href: "#",
  },
];

// ─── Person ────────────────────────────────────────────────────────────────
export const PERSON = {
  name: "Abhijeet Moond",
  firstName: "Abhijeet",
  tagline: "Spreading happiness through creativity",
  bio: "I'm a passionate creative professional who blends technology with artistry. From capturing breathtaking visuals to crafting compelling digital narratives, I bring energy and enthusiasm to every project. Whether I'm behind the camera, in the editing suite, or managing social campaigns — I pour my heart into everything I create.",
  email: "abhijeet@example.com",
  location: "Mumbai, India",
  availability: "Available for Freelance",
};

// ─── Roles (typing animation) ───────────────────────────────────────────────
export const ROLES = [
  "Tech Enthusiast",
  "Social Media Manager",
  "Video Editor",
  "Videographer",
  "Photo Editor",
  "Gamer",
];

// ─── Stats ───────────────────────────────────────────────────────────────────
export const STATS = [
  { value: 50, suffix: "+", label: "Projects Done" },
  { value: 3,  suffix: "+", label: "Years Experience" },
  { value: 20, suffix: "+", label: "Happy Clients" },
  { value: 5,  suffix: "+", label: "Platforms Managed" },
];

// ─── Skills ──────────────────────────────────────────────────────────────────
export const SKILL_CATEGORIES = [
  {
    id: "video",
    title: "Video Editing",
    icon: "Film",
    color: "neon-blue",
    skills: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics", "Color Grading", "Sound Design"],
    level: 90,
  },
  {
    id: "photo",
    title: "Photography",
    icon: "Camera",
    color: "neon-purple",
    skills: ["Composition", "Lighting", "Adobe Lightroom", "Photoshop", "Portrait", "Product Shoots"],
    level: 85,
  },
  {
    id: "social",
    title: "Social Media",
    icon: "TrendingUp",
    color: "neon-cyan",
    skills: ["Content Strategy", "Analytics", "Community Mgmt", "Reels / Shorts", "Brand Identity", "Scheduling"],
    level: 88,
  },
  {
    id: "tech",
    title: "Tech Enthusiasm",
    icon: "Cpu",
    color: "neon-pink",
    skills: ["Gadget Reviews", "Software Testing", "Tech Research", "AI Tools", "Productivity Hacks", "Open Source"],
    level: 80,
  },
  {
    id: "gaming",
    title: "Gaming",
    icon: "Gamepad2",
    color: "neon-green",
    skills: ["Competitive Gaming", "Game Reviews", "Live Streaming", "Esports", "Game Walkthroughs", "Modding"],
    level: 92,
  },
];

// ─── Portfolio images ─────────────────────────────────────────────────────────
export const PORTFOLIO_ITEMS = [
  { id: 1,  src: "/images/photo-1.jpg",  title: "Urban Horizon",     category: "Photography",  aspect: "tall" },
  { id: 2,  src: "/images/photo-2.jpg",  title: "Motion Reel",       category: "Video Editing", aspect: "wide" },
  { id: 3,  src: "/images/photo-3.jpg",  title: "Brand Campaign",    category: "Social Media",  aspect: "square" },
  { id: 4,  src: "/images/photo-4.jpg",  title: "Golden Hour",       category: "Photography",   aspect: "tall" },
  { id: 5,  src: "/images/photo-5.jpg",  title: "Product Showcase",  category: "Photography",   aspect: "square" },
  { id: 6,  src: "/images/photo-6.jpg",  title: "Cinematic Cut",     category: "Video Editing", aspect: "wide" },
  { id: 7,  src: "/images/photo-7.jpg",  title: "Street Pulse",      category: "Photography",   aspect: "tall" },
  { id: 8,  src: "/images/photo-8.jpg",  title: "Viral Content",     category: "Social Media",  aspect: "square" },
  { id: 9,  src: "/images/photo-9.jpg",  title: "Aesthetic Reel",    category: "Video Editing", aspect: "wide" },
  { id: 10, src: "/images/photo-10.jpg", title: "Portrait Series",   category: "Photography",   aspect: "tall" },
];

// ─── Services ─────────────────────────────────────────────────────────────────
export const SERVICES = [
  {
    id: "video",
    icon: "Film",
    title: "Video Editing",
    description: "Cinematic cuts, motion graphics, color grading, and full post-production — stories that move people.",
    color: "neon-blue",
    features: ["YouTube / Reels / Shorts", "Motion Graphics", "Color Grading", "Sound Design"],
  },
  {
    id: "content",
    icon: "PenTool",
    title: "Content Creation",
    description: "From concept to delivery — scroll-stopping visuals and copy that build audiences and drive engagement.",
    color: "neon-purple",
    features: ["Script Writing", "Visual Storytelling", "Brand Aesthetics", "Trend Research"],
  },
  {
    id: "social",
    icon: "Share2",
    title: "Social Media Mgmt",
    description: "Full-cycle social media management that grows communities, boosts reach, and converts followers.",
    color: "neon-cyan",
    features: ["Content Calendar", "Community Mgmt", "Analytics & Reports", "Growth Strategy"],
  },
  {
    id: "photo",
    icon: "Camera",
    title: "Photography & Editing",
    description: "Portraits, product shoots, events — sharp composition and flawless post-processing every time.",
    color: "neon-pink",
    features: ["Portrait Photography", "Product Shoots", "Event Coverage", "Photo Retouching"],
  },
];

// ─── Socials ──────────────────────────────────────────────────────────────────
export const SOCIALS = [
  { label: "Instagram", icon: "Instagram", href: "#" },
  { label: "YouTube",   icon: "Youtube",   href: "#" },
  { label: "Twitter/X", icon: "Twitter",   href: "#" },
  { label: "LinkedIn",  icon: "Linkedin",  href: "#" },
];

// ─── Nav links ─────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home",        href: "#hero" },
  { label: "About",       href: "#about" },
  { label: "Skills",      href: "#skills" },
  { label: "Portfolio",   href: "#portfolio" },
  { label: "Services",    href: "#services" },
  { label: "Contact",     href: "#contact" },
];

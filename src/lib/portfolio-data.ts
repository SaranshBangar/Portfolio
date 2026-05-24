// Static portfolio content: experiences, projects, testimonials, skills, nav.
// Pulled from the live portfolio + repo content. Keep this file flat & boring.

export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  year: string;
  summary: string;
  bullets: string[];
  stack: string[];
  link: string;
  current?: boolean;
}

export interface Project {
  id: number;
  no: string;
  name: string;
  kind: string;
  year: string;
  description: string;
  tags: string[];
  live?: string;
  repo?: string;
  accent: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  link: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface NavLink {
  id: string;
  label: string;
}

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Technology Apprentice",
    company: "Morgan Stanley",
    location: "Bengaluru, IN",
    period: "Aug 2025, Present",
    year: "2025",
    summary: "Building internal telemetry tools for the Electronic Trading desk.",
    bullets: [
      "Shipped operator tooling that cut a recurring reconciliation step from 14 minutes to under a minute.",
      "Designed Snowflake views that consolidated five upstream sources into one queryable surface.",
      "Partnered with the trading-systems team on observability instrumentation now used by 30+ engineers.",
    ],
    stack: ["Python", "3Forge", "Snowflake", "REST"],
    link: "https://www.morganstanley.com",
    current: true,
  },
  {
    id: 2,
    role: "Software Engineer Intern",
    company: "Erino",
    location: "Remote",
    period: "Dec 2024, Feb 2025",
    year: "2024",
    summary: "Frontend feature work and REST APIs for a sales-ops platform.",
    bullets: [
      "Built React + MUI components that became the firm's reusable UI primitives.",
      "Designed and shipped Express + TypeScript endpoints with the product team end-to-end.",
      "Cut average component render time ~20% by removing unnecessary re-renders.",
    ],
    stack: ["React", "TypeScript", "Express", "Material UI"],
    link: "https://erino.io/",
  },
  {
    id: 3,
    role: "Fullstack Developer Intern",
    company: "Fuelemy",
    location: "Remote",
    period: "Jul 2024, Jan 2025",
    year: "2024",
    summary: "Marketing site, dashboards, bug triage.",
    bullets: [
      "Built dynamic landing pages and a customer-facing dashboard in React + Express.",
      "Triaged and resolved frontend defects, reported issues down ~35%.",
      "Tightened responsive behaviour across the web app's most-used surfaces.",
    ],
    stack: ["React", "Express", "Tailwind"],
    link: "https://www.linkedin.com/company/fuelemy/",
  },
  {
    id: 4,
    role: "Frontend Engineer Intern",
    company: "Falcon AI",
    location: "Remote",
    period: "Jun 2024, Aug 2024",
    year: "2024",
    summary: "Production UIs for an AI inference product.",
    bullets: [
      "Built and maintained the React + SASS surfaces that present model output to end users.",
      "Worked with backend + ML to keep the contract between inference pipelines and UI stable.",
      "Tuned rendering paths to keep the experience smooth on lower-end devices.",
    ],
    stack: ["React", "SASS", "TypeScript"],
    link: "https://www.linkedin.com/company/getfalcon/",
  },
  {
    id: 5,
    role: "Technical Advisor",
    company: "Founders Club, SRMIST",
    location: "Chennai, IN",
    period: "Oct 2023, Present",
    year: "2023",
    summary: "Mentoring and shipping campus product.",
    bullets: [
      "Lead a small team of developers building tooling for college initiatives.",
      "Reviewed code, paired with juniors, and set conventions the club still uses.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase"],
    link: "https://www.thefoundersclub.in/",
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    no: "01",
    name: "CloudSRM",
    kind: "Cloud storage",
    year: "2024",
    description: "A Drive-style file vault for the SRM campus, uploads, sharing, previews, search.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Appwrite"],
    live: "https://cloud-srm.vercel.app/",
    repo: "https://github.com/SaranshBangar/CloudSRM",
    accent: "#b8421d",
  },
  {
    id: 2,
    no: "02",
    name: "IdeaClinic",
    kind: "Forum platform",
    year: "2024",
    description: "A forum + program runner for SRM's innovation and entrepreneurship cell.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    live: "https://ideaclinic-forum.vercel.app/",
    repo: "https://github.com/founder-srm/ideaclinic_forum",
    accent: "#b8421d",
  },
  {
    id: 3,
    no: "03",
    name: "Course-GPT",
    kind: "AI tooling",
    year: "2024",
    description: "Generates curriculum scaffolds from a course brief, using Flan-T5-XXL on Hugging Face.",
    tags: ["React", "Node", "Express", "MongoDB", "Flan-T5"],
    live: "https://kalvium-course-gpt.vercel.app/",
    repo: "https://github.com/SaranshBangar/course-gpt",
    accent: "#b8421d",
  },
  {
    id: 4,
    no: "04",
    name: "GPU Dash",
    kind: "Systems dashboard",
    year: "2024",
    description: "Real-time GPU + CPU telemetry portal with a Rust backend and a React surface.",
    tags: ["Rust", "TypeScript", "React"],
    repo: "https://github.com/Tom-Dick-Harry/gpu-dash-tdh",
    accent: "#b8421d",
  },
  {
    id: 5,
    no: "05",
    name: "ZipIt",
    kind: "Gov-tech",
    year: "2024",
    description: "Moves PMSSS, a national scholarship application, fully online for student users.",
    tags: ["Next.js", "Node", "Supabase"],
    repo: "https://github.com/SaranshBangar/PMSSS-Student-Website",
    accent: "#b8421d",
  },
  {
    id: 6,
    no: "06",
    name: "CarHub",
    kind: "Marketplace UI",
    year: "2024",
    description: "A car rental + showcase surface, search, filter, model detail. Responsive end-to-end.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://car-rental-saransh-bangar.vercel.app/",
    repo: "https://github.com/SaranshBangar/Car_Rental_NextJS",
    accent: "#b8421d",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Saransh is an exceptional developer who brings both deep technical expertise and a fantastic collaborative spirit to the team. His problem-solving skills and dedication are a huge asset.",
    author: "Gayathri S",
    role: "Director, Morgan Stanley",
    link: "https://www.linkedin.com/in/gayathri-shankaran-79560b151/",
  },
  {
    id: 2,
    text: "Saransh's dedication is commendable. He's a quick learner, constantly driven to improve, and his passion for coding is truly inspiring.",
    author: "Akansha Srivastava",
    role: "Founder, Erino",
    link: "https://www.linkedin.com/in/akansha-srivastava/",
  },
  {
    id: 3,
    text: "His technical skills are top-notch and he consistently goes above and beyond to ensure project success.",
    author: "Kuenzang",
    role: "Co-founder, Erino",
    link: "https://www.linkedin.com/in/kuenzang-sherub/",
  },
  {
    id: 4,
    text: "Saransh showed remarkable proficiency in frontend development. He adapted quickly to our workflow and made an immediate impact.",
    author: "Vaibhav Agarwal",
    role: "CEO, Falcon AI",
    link: "https://www.linkedin.com/in/mrvaibhav98/",
  },
  {
    id: 5,
    text: "A great coder with the right mindset, a self-starter whose technical skills and problem-solving approach are invaluable.",
    author: "Rishab Raj",
    role: "Founder, STRMLY",
    link: "https://www.linkedin.com/in/rishab-raj-34281122a",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "SQL", "Rust*"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Angular", "Vue / Nuxt", "Tailwind", "shadcn / MUI"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Hono", "REST", "JWT", "Appwrite / Supabase"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Snowflake"],
  },
  {
    title: "Workflow",
    items: ["Git", "GitHub Actions", "Vercel", "Figma", "Linear"],
  },
  {
    title: "Trading-tech",
    items: ["3Forge", "Time-series ops", "Internal tooling"],
  },
];

export const NAV_LINKS: NavLink[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "words", label: "Words" },
  { id: "contact", label: "Contact" },
];

export const RESUME_URL = "https://drive.google.com/drive/folders/1GcwiK2DfFOEbB14ACD0m_vEjhQ5SqysZ?usp=sharing";

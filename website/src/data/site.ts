export const site = {
  title: "R-Candy Solid Propellant Rocket — Experimental Aerospace Engineering Project",
  shortTitle: "R-Candy Rocket Project",
  projectRecordName: "R-Candy Solid Propellant Rocket with De Laval Nozzle",
  subtitle:
    "A Student Research Project Exploring Rocket Propulsion Fundamentals, Combustion Science, Nozzle Theory, Instrumentation, and Engineering Design",
  description:
    "A student-led aerospace engineering research portfolio exploring rocket propulsion fundamentals, combustion science, De Laval nozzle theory, instrumentation, measurement uncertainty and responsible experimental engineering.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://r-candy-rocket-project.vercel.app").replace(/\/$/, ""),
  githubUser: "Sainandanjadhav0101-crypto",
  githubProfile: "https://github.com/Sainandanjadhav0101-crypto",
  repoName: "R-Candy-Rocket-Project",
  repoUrl: "https://github.com/Sainandanjadhav0101-crypto/R-Candy-Rocket-Project",
  branch: "main",
} as const;

export const repoBlobUrl = (repoPath: string) => `${site.repoUrl}/blob/${site.branch}/${repoPath}`;
export const repoTreeUrl = (repoPath: string) => `${site.repoUrl}/tree/${site.branch}/${repoPath}`;

export type NavItem = {
  href: string;
  label: string;
  longLabel: string;
  description: string;
};

export const navItems: NavItem[] = [
  { href: "/", label: "Home", longLabel: "Home", description: "Project overview, motivation, objectives and team." },
  {
    href: "/research/",
    label: "Research",
    longLabel: "Research & Chemistry",
    description: "Oxidizers and fuels, combustion fundamentals, thermodynamics and chemical safety.",
  },
  {
    href: "/nozzle-design/",
    label: "Nozzle",
    longLabel: "Nozzle Design",
    description: "De Laval nozzle theory, compressible flow, Mach number and choked flow.",
  },
  {
    href: "/calculations/",
    label: "Calculations",
    longLabel: "Engineering Calculations",
    description: "Dimensional analysis, SI units, fundamental physics and measurement uncertainty.",
  },
  {
    href: "/methodology/",
    label: "Methodology",
    longLabel: "Construction & Methodology",
    description: "The research workflow, project timeline and the status of each stage.",
  },
  {
    href: "/safety/",
    label: "Safety",
    longLabel: "Safety & Responsible Engineering",
    description: "Hazards, risk assessment, supervision, legal compliance and ethics.",
  },
  {
    href: "/results/",
    label: "Results",
    longLabel: "Results & Research",
    description: "Achievements, observations, limitations, uncertainty and future research.",
  },
  {
    href: "/gallery/",
    label: "Gallery",
    longLabel: "Project Gallery",
    description: "Original project photographs and clearly labelled conceptual illustrations.",
  },
  {
    href: "/documentation/",
    label: "Docs",
    longLabel: "Documentation",
    description: "Every Markdown document in the repository, rendered for the web.",
  },
];

export const RECORD_DISCLAIMER =
  "Dimensions and component descriptions shown on this website are historical project records and are not engineering approval, manufacturing instructions, or a recommendation to build or operate a rocket motor.";

export const NO_DATA_LABEL = "Experimental data not yet documented.";

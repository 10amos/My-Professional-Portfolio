export type ProjectCategory = "SaaS & Web Apps" | "Enterprise IT" | "Creative & Media";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  label: string;
  description: string;
  tags: string[];
  number: string;
  theme: "blue" | "orange" | "purple" | "green" | "dark" | "cinema";
  showArchitecture?: boolean;
  url?: string;
};

export const projects: Project[] = [
  {
    slug: "vaultbridge",
    name: "VaultBridge",
    category: "SaaS & Web Apps",
    label: "PROPTECH · WEB + MOBILE",
    description: "A connected platform for managing properties, people, and the details in between.",
    tags: ["Multi-tenancy", "SaaS", "iOS & Android"],
    number: "01",
    theme: "blue",
  },
  {
    slug: "stockroom",
    name: "StockRoom",
    category: "Enterprise IT",
    label: "INVENTORY · OPERATIONS",
    description: "A more reliable way to reconcile inventory, built around traceability and trust.",
    tags: ["Inventory", "Append-only ledger", "IMEI tracking"],
    number: "02",
    theme: "orange",
  },
  {
    slug: "gl-glow",
    name: "G&L Glow",
    category: "SaaS & Web Apps",
    label: "E-COMMERCE · INTERNATIONAL",
    description: "A global storefront designed to make cross-border shopping feel effortless.",
    tags: ["E-commerce", "Multi-currency", "Digital payments"],
    number: "03",
    theme: "purple",
    url: "https://glglow.org",
  },
  {
    slug: "tech-square-solutions",
    name: "Tech Square Solutions",
    category: "Enterprise IT",
    label: "DIGITAL AGENCY · COMMERCE",
    description: "A digital home for technology services, enterprise solutions, and hardware commerce.",
    tags: ["Enterprise IT", "Commerce", "Digital strategy"],
    number: "04",
    theme: "green",
    url: "https://techsquaresolutions.org",
  },
  {
    slug: "joy-global",
    name: "Joy Global",
    category: "SaaS & Web Apps",
    label: "FINTECH · AUTOMATION",
    description: "A cooperative savings experience built around consistent, scheduled contributions.",
    tags: ["Fintech", "Automation", "Scheduled jobs"],
    number: "05",
    theme: "dark",
  },
  {
    slug: "queenpearl-production",
    name: "Queenpearl Production",
    category: "Creative & Media",
    label: "FILM · PRODUCTION",
    description: "A project for Queenpearl Production, a movie production company.",
    tags: ["Film", "Production"],
    number: "06",
    theme: "cinema",
    showArchitecture: false,
  },
];

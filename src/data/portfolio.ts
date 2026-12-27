// Fatos que não dependem do idioma. Os textos ficam em data/copy.

export const projectIds = ["meusaldo", "data-atlas", "sira"] as const;
export type ProjectId = (typeof projectIds)[number];

export const projectLinks = {
  meusaldo: {
    demo: "https://meusaldo-eight.vercel.app",
    code: "https://github.com/pedro-sls/controle-de-gastos",
  },
  "data-atlas": {
    demo: "https://data-atlas-five.vercel.app",
    code: "https://github.com/pedro-sls/data-atlas",
  },
  sira: {
    demo: "https://sira-jet.vercel.app",
    code: "https://github.com/GabeMarques-Intetsu/SIRA",
  },
} satisfies Record<ProjectId, { demo: string; code: string }>;

export type AtlasRoleId =
  | "data-engineer"
  | "data-architect"
  | "analytics-engineer"
  | "data-analyst"
  | "bi-specialist"
  | "product-data-analyst"
  | "data-scientist"
  | "ml-engineer"
  | "ai-data-engineer";

/** Cargos de cada etapa do caminho do dado, na ordem das etapas. */
export const atlasStageRoles: readonly (readonly AtlasRoleId[])[] = [
  ["data-engineer", "data-architect"],
  ["data-engineer", "data-architect", "analytics-engineer"],
  ["analytics-engineer", "data-engineer", "data-analyst"],
  ["data-analyst", "bi-specialist", "product-data-analyst"],
  ["data-scientist", "ml-engineer", "ai-data-engineer"],
];

export function getAtlasRoleUrl(role: AtlasRoleId) {
  return `${projectLinks["data-atlas"].demo}/#/role/${role}`;
}

export const roomOpeningHours = { start: 8, end: 18 };

export const roomBookings = [
  { start: 8, end: 10, title: "lesson" },
  { start: 13, end: 15, title: "exam" },
] as const;

export const jobIds = ["adr", "quinze"] as const;

export const courseMaterialUrl =
  "https://github.com/pedro-sls/Como-construir-agentes-de-IA-para-iniciantes";

export const toolSourceIds = [
  "internships",
  "meusaldo",
  "data-atlas",
  "sira",
  "ifpb",
  "course",
] as const;
export type ToolSourceId = (typeof toolSourceIds)[number];

export type ToolAreaId =
  | "backend"
  | "frontend"
  | "automation"
  | "data"
  | "quality"
  | "process";

export type TranslatedToolId =
  | "restApis"
  | "roles"
  | "htmlCss"
  | "chatAgents"
  | "llms"
  | "requirements"
  | "docs"
  | "agile";

/** Nomes próprios vêm prontos; os demais têm tradução em data/copy. */
type Tool = { in?: readonly ToolSourceId[] } & (
  | { name: string }
  | { key: TranslatedToolId }
);

// Fonte: currículo geral. "in" indica onde a ferramenta foi usada.
export const toolAreas: readonly { id: ToolAreaId; tools: readonly Tool[] }[] = [
  {
    id: "backend",
    tools: [
      { name: "Node.js", in: ["internships"] },
      { name: "NestJS", in: ["internships"] },
      { name: "Express" },
      { name: "Python", in: ["ifpb"] },
      { name: "Flask", in: ["ifpb"] },
      { key: "restApis", in: ["internships", "ifpb"] },
      { name: "OpenAPI" },
      { name: "Webhooks", in: ["internships"] },
      { name: "BullMQ", in: ["internships"] },
      { key: "roles", in: ["internships", "ifpb"] },
    ],
  },
  {
    id: "frontend",
    tools: [
      { name: "TypeScript", in: ["internships", "meusaldo", "sira"] },
      { name: "JavaScript", in: ["data-atlas", "sira"] },
      { name: "React", in: ["internships", "meusaldo", "sira"] },
      { name: "Next.js", in: ["internships", "meusaldo", "sira", "ifpb"] },
      { name: "Tailwind CSS", in: ["meusaldo", "sira"] },
      { name: "Astro" },
      { key: "htmlCss", in: ["data-atlas", "sira"] },
    ],
  },
  {
    id: "automation",
    tools: [
      { name: "n8n", in: ["internships", "course"] },
      { name: "Make", in: ["internships"] },
      { name: "Zaia", in: ["internships"] },
      { key: "chatAgents", in: ["internships", "course"] },
      { key: "llms", in: ["internships", "course"] },
      { name: "WhatsApp Business API", in: ["internships"] },
    ],
  },
  {
    id: "data",
    tools: [
      { name: "SQL", in: ["internships", "meusaldo", "ifpb"] },
      { name: "PostgreSQL", in: ["internships", "meusaldo", "sira", "ifpb"] },
      { name: "Supabase", in: ["meusaldo", "sira"] },
      { name: "Redis", in: ["internships"] },
      { name: "Pandas", in: ["ifpb"] },
      { name: "ETL", in: ["ifpb"] },
      { name: "ECharts" },
      { name: "Chart.js" },
    ],
  },
  {
    id: "quality",
    tools: [
      { name: "Git", in: ["internships", "meusaldo", "data-atlas", "sira", "ifpb"] },
      { name: "GitHub Actions", in: ["internships", "meusaldo"] },
      { name: "Docker", in: ["internships", "meusaldo"] },
      { name: "Vitest", in: ["meusaldo", "sira"] },
      { name: "Playwright", in: ["meusaldo", "sira"] },
      { name: "pytest" },
      { name: "Linux" },
      { name: "Vercel", in: ["meusaldo", "data-atlas", "sira"] },
    ],
  },
  {
    id: "process",
    tools: [
      { key: "requirements", in: ["sira"] },
      { key: "docs", in: ["internships"] },
      { name: "BPMN" },
      { key: "agile", in: ["sira"] },
    ],
  },
];

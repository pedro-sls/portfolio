import { profile } from "@/data/profile";

export const siteConfig = {
  keywords: [
    "Pedro Sales",
    "Software Engineering",
    "Portfolio",
    "Web Development",
    "Automation",
    "Integrations",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Next.js",
    "React",
    "Python",
    "Flask",
    "PostgreSQL",
    "n8n",
  ],
  metadata: {
    en: {
      title: "Pedro Sales | Software Engineering Portfolio",
      description:
        "Software Engineering portfolio by Pedro Sales, focused on web development, automation, integrations, and maintainable software foundations.",
    },
    pt: {
      title: "Pedro Sales | Portfólio de Engenharia de Software",
      description:
        "Portfólio de Engenharia de Software de Pedro Sales, com foco em desenvolvimento web, automações, integrações e bases de software bem estruturadas.",
    },
  },
} as const;

export function getSiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  return url.startsWith("http") ? url : `https://${url}`;
}

export function getSiteName() {
  return `${profile.name} Portfolio`;
}

/**
 * Sorts the tools a write-up names in its Stack chapter into the categories
 * its bento shows: the page lists what was used, grouped, and nothing else.
 * The order of `categories` is the order of the cells. A tool not listed
 * here falls under "Other", so a new name still shows.
 */
import type { Localized } from "./localized"

export const categories = [
  { id: "ai", label: { en: "AI & agents", es: "IA y agentes" } },
  { id: "lang", label: { en: "Languages", es: "Lenguajes" } },
  { id: "backend", label: { en: "Backend", es: "Backend" } },
  { id: "data", label: { en: "Data", es: "Datos" } },
  { id: "web", label: { en: "Web & mobile", es: "Web y móvil" } },
  {
    id: "cloud",
    label: { en: "Cloud & infrastructure", es: "Nube e infraestructura" },
  },
  { id: "tooling", label: { en: "Tooling", es: "Herramientas" } },
  { id: "other", label: { en: "Other", es: "Otros" } },
] as const satisfies readonly { id: string; label: Localized<string> }[]

type CategoryId = (typeof categories)[number]["id"]

const members: Record<Exclude<CategoryId, "other">, readonly string[]> = {
  ai: ["LangGraph", "LiveKit Agents", "MCP", "OpenAI"],
  lang: ["Python", "Rust", "Swift", "TypeScript"],
  backend: [
    "FastAPI",
    "Django",
    "Axum",
    "Hono",
    "Socket.IO",
    "Better Auth",
    "Clerk",
  ],
  data: [
    "PostgreSQL",
    "PostGIS",
    "Redis",
    "SQLite",
    "Neon",
    "SQLAlchemy",
    "Alembic",
    "Drizzle",
    "Drizzle ORM",
    "SwiftData",
    "Amazon Creators API",
    "Keepa",
    "Oxylabs",
    "Bright Data",
  ],
  web: [
    "Astro",
    "React",
    "React Flow",
    "Next.js",
    "SvelteKit",
    "Tauri",
    "Electron",
    "TanStack Start",
    "SwiftUI",
    "Tailwind CSS",
    "GSAP",
    "Zustand",
    "Dagre",
    "Mapbox",
    "Geist",
    "Geist Mono",
    "Generated textures",
  ],
  cloud: [
    "AWS",
    "AWS ECS Fargate",
    "AWS S3",
    "SQS",
    "Google Cloud",
    "Firebase",
    "Bunny",
    "Docker",
    "Terraform",
    "Packer",
    "GitHub Actions",
    "Vercel",
    "Grafana",
    "Sentry",
  ],
  tooling: [
    "pytest",
    "ruff",
    "uv",
    "Lighthouse CI",
    "pnpm",
    "Prettier",
    "Husky",
    "Commitlint",
  ],
}

// "Astro 7", "Tailwind CSS 4": the version is not part of the name.
const key = (name: string) =>
  name
    .replace(/\s+\d+(\.\d+)*$/, "")
    .trim()
    .toLowerCase()

const byTool = new Map<string, CategoryId>()
for (const [id, names] of Object.entries(members))
  for (const name of names) byTool.set(key(name), id as CategoryId)

/** The tools of a sheet's rows, grouped by category, empty ones dropped. */
export function groupTools(rows: readonly { name: string }[]) {
  const tools = [...new Set(rows.flatMap((row) => row.name.split(" · ")))]
  return categories
    .map((category) => ({
      ...category,
      tools: tools.filter(
        (tool) => (byTool.get(key(tool)) ?? "other") === category.id
      ),
    }))
    .filter((category) => category.tools.length > 0)
}

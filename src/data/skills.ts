/**
 * The stack, grouped around the AI Engineer profile: the AI groups first
 * (models, orchestration and agents, RAG), then the general engineering,
 * each tool under a label that is true for it (backend, databases, web and
 * mobile, cloud, observability), then the languages and the tools used every
 * day. PostgreSQL lives once, under RAG, with its pgvector tag.
 *
 * What is listed is what the owner has really used: his own repositories
 * (dependencies and code), the work in `experience.ts` and `projects.ts`, and
 * the daily tools he named himself. A tool asked for by job posts but not
 * used (Kubernetes, Azure, Bedrock, Pinecone...) is not listed. A tool with
 * no brand mark anywhere (Langfuse, LangSmith) is left out too: nothing is
 * drawn by hand.
 */
import type { Localized } from "./localized"

export interface StackTool {
  name: string
  /**
   * Services or extensions used with it, shown as small tags under the name
   * (the AWS services, pgvector on PostgreSQL).
   */
  services?: readonly string[]
  /**
   * The tool's brand mark: an export name in `simple-icons` ("siPython") or
   * a key of `brand-marks.ts` ("brandAws") for the brands the package no
   * longer ships. Every tool has one: something with no mark of its own (a
   * practice, a concept) does not belong in this list.
   */
  icon: string
  /**
   * Less weight: a small chip after the main tools of its group (the general
   * engineering tools the AI profile does not lead with).
   */
  compact?: boolean
}

/** Which cell of the bento the group fills (see `Stack.astro`). */
export type StackGroupId =
  | "models"
  | "orchestration"
  | "rag"
  | "backend"
  | "data"
  | "web"
  | "cloud"
  | "observability"
  | "languages"
  | "daily"

export interface StackGroup {
  id: StackGroupId
  label: Localized<string>
  items: readonly StackTool[]
}

export const stack: readonly StackGroup[] = [
  {
    id: "models",
    label: { en: "Models & SDKs", es: "Modelos y SDKs" },
    items: [
      { name: "OpenAI", icon: "brandOpenai" },
      { name: "Anthropic", icon: "siAnthropic" },
      { name: "Gemini", icon: "siGooglegemini" },
      { name: "Ollama", icon: "siOllama" },
      { name: "OpenRouter", icon: "siOpenrouter" },
      { name: "ElevenLabs", icon: "siElevenlabs" },
    ],
  },
  {
    id: "orchestration",
    label: { en: "Orchestration & agents", es: "Orquestación y agentes" },
    items: [
      { name: "LangChain", icon: "siLangchain" },
      { name: "LangGraph", icon: "siLanggraph" },
      { name: "OpenAI Agents SDK", icon: "brandOpenai" },
      { name: "Vercel AI SDK", icon: "siVercel" },
      { name: "MCP", icon: "siModelcontextprotocol" },
      { name: "LiveKit", icon: "siLivekit" },
    ],
  },
  {
    id: "rag",
    label: { en: "RAG & vector databases", es: "RAG y bases vectoriales" },
    items: [
      { name: "Qdrant", icon: "siQdrant" },
      { name: "PostgreSQL", icon: "siPostgresql", services: ["pgvector"] },
    ],
  },
  {
    id: "backend",
    label: { en: "Backend", es: "Backend" },
    items: [
      { name: "FastAPI", icon: "siFastapi" },
      { name: "Pydantic", icon: "siPydantic" },
      { name: "SQLAlchemy", icon: "siSqlalchemy" },
      { name: "Django", icon: "siDjango", compact: true },
      { name: "Flask", icon: "siFlask", compact: true },
      { name: "Node.js", icon: "siNodedotjs", compact: true },
      { name: "Hono", icon: "siHono", compact: true },
      { name: "ASP.NET / .NET", icon: "siDotnet", compact: true },
    ],
  },
  {
    id: "data",
    label: { en: "Databases", es: "Bases de datos" },
    items: [
      { name: "Redis", icon: "siRedis" },
      { name: "SQL Server", icon: "brandSqlserver" },
      { name: "MySQL", icon: "siMysql" },
      { name: "SQLite", icon: "siSqlite" },
    ],
  },
  {
    id: "web",
    label: { en: "Web & mobile", es: "Web y móvil" },
    items: [
      { name: "React", icon: "siReact" },
      { name: "Next.js", icon: "siNextdotjs" },
      { name: "React Native", icon: "siReact", compact: true },
      { name: "Expo", icon: "siExpo", compact: true },
      { name: "Astro", icon: "siAstro", compact: true },
      { name: "Tailwind CSS", icon: "siTailwindcss", compact: true },
    ],
  },
  {
    id: "cloud",
    label: { en: "Cloud & infrastructure", es: "Nube e infraestructura" },
    items: [
      {
        name: "AWS",
        icon: "brandAws",
        services: ["Lambda", "ECS", "S3", "RDS", "SQS"],
      },
      { name: "Google Cloud", icon: "siGooglecloud" },
      { name: "Firebase", icon: "siFirebase" },
      { name: "Docker", icon: "siDocker" },
      { name: "Terraform", icon: "siTerraform" },
      { name: "GitHub Actions", icon: "siGithubactions" },
    ],
  },
  {
    id: "observability",
    label: { en: "Observability", es: "Observabilidad" },
    items: [
      { name: "OpenTelemetry", icon: "siOpentelemetry" },
      { name: "Grafana", icon: "siGrafana" },
      { name: "Sentry", icon: "siSentry" },
    ],
  },
  {
    id: "languages",
    label: { en: "Languages", es: "Lenguajes" },
    items: [
      { name: "Python", icon: "siPython" },
      { name: "TypeScript", icon: "siTypescript" },
      { name: "Rust", icon: "siRust" },
      { name: "JavaScript", icon: "siJavascript", compact: true },
      { name: "C#", icon: "brandCsharp", compact: true },
      { name: "Java", icon: "siOpenjdk", compact: true },
      { name: "Kotlin", icon: "siKotlin", compact: true },
      { name: "Swift", icon: "siSwift", compact: true },
      { name: "PHP", icon: "siPhp", compact: true },
    ],
  },
  {
    id: "daily",
    label: {
      en: "Tools I use every day",
      es: "Herramientas que uso a diario",
    },
    items: [
      { name: "Claude Code", icon: "siClaude" },
      { name: "Cursor", icon: "siCursor" },
      { name: "GitHub Copilot", icon: "siGithubcopilot" },
      { name: "Codex", icon: "brandOpenai" },
    ],
  },
]

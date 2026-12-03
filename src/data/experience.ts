/**
 * Work history, newest first. Facts taken from Steven's LinkedIn
 * (linkedin.com/in/steven-mendez-dev, read 2026-10-24), his CV and the v2
 * data he confirmed on 2026-10-07. Quantities are self-reported. Plain
 * statements only: no closing flourishes.
 *
 * Figures: wrap a figure in `**` to set it in ink (see `emphasis()` in
 * `@/i18n/utils`). At most one `**` per bullet, and only for results, never
 * for counts of things.
 *
 * Order: the current role first, then by end date, latest first. A client
 * project done through an agency gets its own entry when it stands on its
 * own (Dupely); its `terms` line names the agency ("Contract via WERN").
 */
import type { Localized } from "./localized"

export interface ExperienceEntry {
  /** Short label for cross-references ("used at" in Stack). */
  short: string
  company: Localized<string>
  companyUrl?: string
  role: Localized<string>
  /** Contract and place, from the CV. */
  terms: Localized<string>
  /** "YYYY-MM". */
  start: string
  /** "YYYY-MM"; omitted while the role is current. */
  end?: string
  /** One sentence on what the place is and what the role was. */
  summary: Localized<string>
  bullets: Localized<readonly string[]>
  stack: readonly string[]
}

// PENDIENTE DE STEVEN: each `terms` line comes from the CV; he validates it.
export const experience: readonly ExperienceEntry[] = [
  {
    short: "WERN",
    company: { en: "WERN", es: "WERN" },
    companyUrl: "https://www.upwork.com/agencies/wern/",
    role: { en: "Full Stack Engineer", es: "Ingeniero Full Stack" },
    terms: { en: "Contract · Remote", es: "Contrato · Remoto" },
    start: "2025-01",
    summary: {
      en: "A development agency. I did client projects end to end, such as Dupely (below), and now I work on its in-house products.",
      es: "Una agencia de desarrollo. Hice proyectos de clientes de punta a punta, como Dupely (abajo), y hoy trabajo en sus productos propios.",
    },
    bullets: {
      en: [
        "Added LLM and RAG features to client products, with vector search on pgvector and Qdrant.",
        "Built Python REST APIs (FastAPI, Django, Flask) and their React front ends, from the first endpoint to production.",
        "Ran client workloads on AWS (Lambda, ECS, S3, RDS, SQS, CloudWatch), with Docker, Terraform and CI deploys.",
      ],
      es: [
        "Agregué funcionalidades con LLM y RAG a productos de clientes, con búsqueda vectorial en pgvector y Qdrant.",
        "Hice APIs REST en Python (FastAPI, Django, Flask) y sus interfaces en React, desde el primer endpoint hasta producción.",
        "Diseñé y operé la infraestructura de los clientes en AWS (Lambda, ECS, S3, RDS, SQS, CloudWatch), con Docker, Terraform y despliegues por CI.",
      ],
    },
    stack: [
      "Python",
      "FastAPI",
      "Django",
      "Flask",
      "React",
      "AWS",
      "Docker",
      "Terraform",
      "RAG",
      "pgvector",
      "Qdrant",
    ],
  },
  {
    short: "Dupely",
    company: { en: "Dupely", es: "Dupely" },
    companyUrl: "https://dupely.io",
    role: { en: "Back End Developer", es: "Desarrollador Backend" },
    terms: {
      en: "Contract via WERN · Remote",
      es: "Contrato a través de WERN · Remoto",
    },
    start: "2025-12",
    end: "2026-04",
    summary: {
      en: "A startup with a shopping assistant (browser extension and mobile app) that flags inflated prices and better-value alternatives.",
      es: "Una startup con un asistente de compras (extensión y app móvil) que detecta precios inflados y mejores alternativas.",
    },
    bullets: {
      en: [
        "Built the backend the beta launched on, with FastAPI services that serve product and pricing data in real time.",
        "Built the ingestion of products, price history and attributes from Amazon, Walmart and eBay, using official APIs where they existed and, where they didn't, in-house scraping or providers such as Bright Data and Oxylabs.",
        "Contributed to the PostgreSQL schema, the migrations and lookup performance, and proposed a Redis cache-aside for product data.",
      ],
      es: [
        "Hice el backend con el que salió la beta, con servicios en FastAPI que sirven productos y precios en tiempo real.",
        "Hice la ingesta de productos, historial de precios y atributos de Amazon, Walmart y eBay, con las APIs oficiales donde las había y, donde no, con scraping propio o proveedores como Bright Data y Oxylabs.",
        "Colaboré en el esquema de PostgreSQL, las migraciones y el rendimiento de las búsquedas, y propuse una caché de productos en Redis (cache-aside).",
      ],
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "AWS", "ETL"],
  },
  {
    short: "MILRD",
    company: { en: "MILRD AI", es: "MILRD AI" },
    role: {
      en: "Full Stack & AI Engineer",
      es: "Ingeniero Full Stack e IA",
    },
    terms: {
      en: "Direct contract · Remote",
      es: "Contrato directo · Remoto",
    },
    start: "2025-03",
    end: "2025-12",
    summary: {
      en: "A US company that builds AI copilots for teaching. A direct contract, alongside WERN and with its authorization.",
      es: "Una empresa de EE. UU. que hace copilotos de IA para la enseñanza. Contrato directo, en paralelo a WERN y con su autorización.",
    },
    bullets: {
      en: [
        "Built the web platform their team uses to run a computer-use benchmark on AWS. It puts models through 20-50 tasks, scores the results and lets anyone write a new task without code.",
        "Built the flowchart editor of their training platform, with AI generation, and shipped LLM and RAG features (pgvector) inside their team, on two-week sprints.",
        "Built Vidlog from start to finish, a desktop app that records gameplay with everything the player presses, and the backend that stores and analyses it as training data.",
      ],
      es: [
        "Hice la plataforma web con la que su equipo corre un benchmark de computer-use en AWS. Pone a los modelos a resolver de 20 a 50 tareas, califica los resultados y deja crear tareas nuevas sin programar.",
        "Hice el editor de diagramas de su plataforma de entrenamiento, con generación por IA, y funcionalidades con LLM y RAG (pgvector) dentro de su equipo, en sprints de dos semanas.",
        "Hice Vidlog de principio a fin, una app de escritorio que graba partidas con todo lo que presiona el jugador, y el backend que las guarda y las analiza como datos de entrenamiento.",
      ],
    },
    stack: [
      "Python",
      "React",
      "TypeScript",
      "LLM evaluation",
      "RAG",
      "pgvector",
    ],
  },
  {
    short: "UNI",
    company: {
      en: "Universidad Nacional de Ingeniería",
      es: "Universidad Nacional de Ingeniería",
    },
    role: {
      en: "Full Stack Developer & Systems Analyst",
      es: "Desarrollador Full Stack y Analista de Sistemas",
    },
    terms: {
      en: "Full-time · On site, Managua",
      es: "Tiempo completo · Presencial, Managua",
    },
    start: "2023-02",
    end: "2024-12",
    summary: {
      en: "I was in charge of the university's budget and fixed-asset systems, and built its warehouse and helpdesk systems.",
      es: "Estuve a cargo de los sistemas de presupuesto y activo fijo de la universidad, e hice los de bodega y helpdesk.",
    },
    bullets: {
      en: [
        "Maintained and extended two legacy ASP.NET / SQL Server systems. The heaviest budget report went from **6 minutes to 7-15 seconds** once I rewrote and indexed its queries.",
        "Built the warehouse and helpdesk systems end to end, with a .NET backend, a React front end and their integrations.",
        "Restored CI/CD after the on-premise servers were renewed, rotating credentials and repointing deployments.",
        "Mentored **8** interns on backend fundamentals and Git.",
      ],
      es: [
        "Mantuve y amplié dos sistemas heredados en ASP.NET y SQL Server. El reporte más pesado de presupuesto pasó de **6 minutos a 7-15 segundos** al optimizar sus consultas.",
        "Hice de punta a punta los sistemas de bodega y helpdesk, con backend en .NET, front end en React y sus integraciones.",
        "Recuperé el CI/CD cuando se renovaron los servidores on-premise, rotando credenciales y reapuntando los despliegues.",
        "Fui mentor de **8** pasantes en fundamentos de backend y Git.",
      ],
    },
    stack: ["C#", ".NET", "ASP.NET", "React", "SQL Server", "CI/CD"],
  },
]

/** The role held now: the first entry without an end date. */
export function currentEntry(): ExperienceEntry | undefined {
  return experience.find((entry) => entry.end === undefined)
}

/** Full months elapsed since a "YYYY-MM" month, as of `now` (build time). */
export function fullMonthsSince(yearMonth: string, now = new Date()): number {
  const [year, month] = yearMonth.split("-").map(Number) as [number, number]
  return (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month)
}

/** Full years elapsed since a "YYYY-MM" month, as of `now` (build time). */
export function fullYearsSince(yearMonth: string, now = new Date()): number {
  return Math.floor(fullMonthsSince(yearMonth, now) / 12)
}

/**
 * First start and last end over every entry. While a role is current,
 * `endYear` is the build year, so it is recomputed on each deploy.
 */
export function careerSpan(): {
  start: string
  startYear: number
  current: boolean
  endYear: number
} {
  const periods = experience
  const start = periods.map((p) => p.start).sort()[0]!
  const current = periods.some((p) => p.end === undefined)
  const lastEnd = periods
    .map((p) => p.end)
    .filter((end): end is string => end !== undefined)
    .sort()
    .at(-1)
  const endYear = current
    ? new Date().getFullYear()
    : Number(lastEnd?.slice(0, 4) ?? start.slice(0, 4))
  return { start, startYear: Number(start.slice(0, 4)), current, endYear }
}

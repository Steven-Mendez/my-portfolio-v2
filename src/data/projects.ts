/**
 * Selected projects, in the order the owner wants them shown: Keepwell,
 * Bidali, Dupely, Interview Agent and Sushi Matsuri lead, then the rest newest first. Years are the repositories' creation
 * dates on GitHub (Bidali: its first migration). Interview Agent's copy comes from
 * `../v2/lib/data.ts` and `../v2/lib/case-studies.ts`.
 */
import type { Lang } from "@/i18n/ui"
import { experience } from "./experience"
import type { Localized } from "./localized"

export interface Project {
  /** URL segment of its write-up: `/work/<slug>/` (see `writeups.ts`). */
  slug: string
  /** One name, or one per language for work titled in both. */
  title: string | Localized<string>
  year: string
  /**
   * Work done for an employer or client: the `short` of its entry in
   * `experience.ts`, shown as "For". Personal projects have none.
   */
  client?: string
  /** One sentence on what it is. */
  summary: Localized<string>
  /** Two or three lines on how it was built. */
  built: Localized<readonly string[]>
  stack: readonly string[]
  repoUrl?: string
  liveUrl?: string
  /** A recorded walkthrough, for work that is not public or not live yet. */
  videoUrl?: string
}

export const projects: readonly Project[] = [
  {
    // The owner's own project: three public repositories (API, iOS, web).
    // Year = creation of the earliest repo (keepwell-ios, 2026-11-03).
    slug: "keepwell",
    title: "Keepwell",
    year: "2026",
    summary: {
      en: "The finance ledger I built for my own money in two currencies, on iPhone and the web, with an MCP server so Claude can read it.",
      es: "El libro de cuentas que hice para mi propio dinero en dos monedas, en iPhone y en la web, con un servidor MCP para que Claude pueda leerlo.",
    },
    built: {
      en: [
        "A SwiftUI iPhone app that keeps its data on the device, and a Next.js web app that works offline as a PWA.",
        "A Hono API on AWS Lambda over Aurora DSQL that syncs the two without losing a payment or a deletion.",
        "An MCP server on the same API, behind OAuth, so an assistant can read the ledger with the person's permission.",
      ],
      es: [
        "Una app de iPhone en SwiftUI que guarda sus datos en el dispositivo y una app web en Next.js que funciona sin conexión como PWA.",
        "Una API en Hono sobre AWS Lambda y Aurora DSQL que sincroniza las dos sin perder un pago ni un borrado.",
        "Un servidor MCP en la misma API, detrás de OAuth, para que un asistente lea el libro con permiso de la persona.",
      ],
    },
    stack: [
      "Swift",
      "SwiftUI",
      "Hono",
      "Next.js",
      "Drizzle",
      "AWS",
      "Terraform",
    ],
    repoUrl: "https://github.com/Steven-Mendez/keepwell-api",
    liveUrl: "https://keepwell-web.vercel.app",
  },
  {
    // Under NDA: no repository link; `videoUrl` is an early build on the
    // iPhone simulator. No `liveUrl` until it is deployed.
    slug: "bidali",
    client: "WERN",
    title: "Bidali",
    year: "2026",
    summary: {
      en: "A home delivery app for Nicaragua that I built at WERN: businesses publish orders, couriers deliver them and customers follow on a map.",
      es: "Una app de entregas a domicilio para Nicaragua que hice en WERN: los negocios publican pedidos, los repartidores los entregan y el cliente los sigue en un mapa.",
    },
    built: {
      en: [
        "A Rust and Axum API over PostgreSQL with PostGIS, built to keep working when the courier loses signal.",
        "One SvelteKit app for the web and, through Tauri, for iOS and Android.",
        "I declared Google Cloud in Terraform, with Firebase for sign-in, Mapbox for maps and Bunny for photos.",
      ],
      es: [
        "Una API en Rust y Axum sobre PostgreSQL con PostGIS, hecha para seguir funcionando cuando el repartidor pierde la señal.",
        "Una sola app en SvelteKit para la web y, a través de Tauri, para iOS y Android.",
        "Declaré Google Cloud en Terraform, con Firebase para el acceso, Mapbox para los mapas y Bunny para las fotos.",
      ],
    },
    stack: [
      "Rust",
      "Axum",
      "PostGIS",
      "SvelteKit",
      "Tauri",
      "Firebase",
      "Mapbox",
      "Google Cloud",
      "Terraform",
    ],
    videoUrl: "https://youtu.be/Mk-9ScKfzTc",
  },
  {
    // A public product; its code is private. No `repoUrl`. Copy from the
    // "Dupely" entry in `experience.ts` and Steven's own commit history
    // (Dec 2025 to Apr 2026; the year is where most of the work fell).
    slug: "dupely",
    client: "Dupely",
    title: { en: "Dupely Backend", es: "Backend de Dupely" },
    year: "2026",
    summary: {
      en: "I worked on the backend of a shopping assistant that finds the same product for less.",
      es: "Trabajé en el backend de un asistente de compras que encuentra el mismo producto a menor precio.",
    },
    built: {
      en: [
        "FastAPI services, migrated from Flask, serve product and pricing data over HTTP and push results live over Socket.IO.",
        "Product data comes from Amazon, Walmart, Wayfair and eBay through a layer that tries each source in order: official APIs first, scraping providers after.",
        "PostgreSQL with async SQLAlchemy for users and products, and a Redis cache with distributed locks in front of the slow lookups.",
      ],
      es: [
        "Servicios en FastAPI, migrados desde Flask, sirven productos y precios por HTTP y envían los resultados en vivo por Socket.IO.",
        "Los datos de producto vienen de Amazon, Walmart, Wayfair y eBay a través de una capa que prueba cada fuente en orden: primero las APIs oficiales, después los proveedores de scraping.",
        "PostgreSQL con SQLAlchemy asíncrono para usuarios y productos, y una caché en Redis con locks distribuidos delante de las consultas lentas.",
      ],
    },
    stack: [
      "Python",
      "FastAPI",
      "Socket.IO",
      "PostgreSQL",
      "SQLAlchemy",
      "Redis",
    ],
    liveUrl: "https://www.dupely.io",
  },
  {
    slug: "interview-agent",
    title: "Interview Agent",
    year: "2026",
    summary: {
      en: "I built it to practise job interviews by voice and get feedback on every answer.",
      es: "Lo hice para practicar entrevistas de trabajo por voz y recibir comentarios sobre cada respuesta.",
    },
    built: {
      en: [
        "Three AI agents share the work: one plans, one interviews you by voice and one grades.",
        "A React web app and a FastAPI API, with the data in PostgreSQL.",
        "An unfinished interview still gets feedback per topic, but no overall score.",
      ],
      es: [
        "Tres agentes de IA se reparten el trabajo: uno planifica, otro te entrevista por voz y otro califica.",
        "Una app web en React y una API en FastAPI, con los datos en PostgreSQL.",
        "Una entrevista incompleta igual recibe comentarios por tema, pero sin nota global.",
      ],
    },
    stack: ["React", "FastAPI", "LangGraph", "LiveKit", "OpenAI", "PostgreSQL"],
    repoUrl: "https://github.com/Steven-Mendez/interview-agent",
    liveUrl: "https://interview-agent-lime-seven.vercel.app",
  },
  {
    // The owner's own project, with a UX/UI designer, Daiara Flores, who made
    // the design; the front end is his. Year = creation of the repo on GitHub
    // (2026-12-01). The event is fictional (the repo's README says so).
    slug: "sushi-matsuri",
    title: "Sushi Matsuri 2026",
    year: "2026",
    summary: {
      en: "A landing page for a fictional sushi festival, in Japanese and Spanish, which began as a poster assignment for my Japanese class. Daiara Flores designed it and I built the front end.",
      es: "La página de un festival de sushi ficticio, en japonés y español, que nació de una tarea de afiche para mi clase de japonés. Daiara Flores la diseñó y yo hice el front end.",
    },
    built: {
      en: [
        "I built all the front end from Daiara Flores's UX/UI design: Astro and Tailwind CSS, fluid from a phone to a wide desktop.",
        "A sushi train that moves by itself, slows when you hover and can be dragged, plus a gallery, a poster carousel and a simulated reservation form.",
        "I deployed it on Vercel and cut the fonts down to the characters the site uses.",
      ],
      es: [
        "Hice todo el front end a partir del diseño UX/UI de Daiara Flores: Astro y Tailwind CSS, fluido desde un teléfono hasta un escritorio ancho.",
        "Un tren de sushi que avanza solo, se frena al pasar el cursor y se puede arrastrar, más una galería, un carrusel de afiches y un formulario de reserva simulado.",
        "Lo desplegué en Vercel y recorté las fuentes a los caracteres que usa el sitio.",
      ],
    },
    stack: ["Astro", "TypeScript", "Tailwind CSS", "Vercel"],
    repoUrl: "https://github.com/Steven-Mendez/sushi-matsuri-2026",
    liveUrl: "https://sushi-matsuri-2026.vercel.app",
  },
  {
    // Client work with private code (the "MILRD" entry in `experience.ts`): a
    // title of my own (not the product's name), no client or product names, no links, no screenshots: the
    // write-up's cover is its architecture diagram. Architecture and stack
    // only, as Steven cleared on 2026-12-02.
    slug: "benchmark-studio",
    client: "MILRD",
    title: { en: "Benchmark Studio", es: "Estudio de Benchmarks" },
    year: "2026",
    summary: {
      en: "A web app I built to test AI agents on real desktops on AWS, and to write new tests just by describing them.",
      es: "Una app web que hice para probar agentes de IA en escritorios reales en AWS y escribir pruebas nuevas con solo describirlas.",
    },
    built: {
      en: [
        "A new task needs no programmer: the author uploads the files, a model writes the task and a real agent attempts it on a fresh desktop before it is published.",
        "The code a model writes runs isolated, and every job has a budget for its model calls.",
        "A React web app and a FastAPI API on AWS, all declared in Terraform and deployed from GitHub Actions.",
      ],
      es: [
        "Una tarea nueva no necesita programador: el autor sube los archivos, un modelo escribe la tarea y un agente real la intenta en un escritorio nuevo antes de publicarse.",
        "El código que escribe un modelo corre aislado, y cada trabajo tiene un presupuesto para sus llamadas al modelo.",
        "Una app web en React y una API en FastAPI sobre AWS, todo declarado en Terraform y desplegado desde GitHub Actions.",
      ],
    },
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Docker",
      "AWS",
      "Terraform",
      "Packer",
      "GitHub Actions",
    ],
  },
  {
    // PENDIENTE DE STEVEN: no `repoUrl` until he says the repo is public.
    // No Lighthouse figures until they are measured on v3.
    slug: "portfolio",
    title: "Portfolio",
    year: "2026",
    summary: {
      en: "This site. I designed my portfolio like an album booklet, in two languages.",
      es: "Este sitio. Diseñé mi portfolio como el libreto de un disco, en dos idiomas.",
    },
    built: {
      en: [
        "I built it with Astro, in English and Spanish.",
        "I use the same type sizes and spacing in every section.",
        "The GSAP animations switch off without JavaScript or with reduced motion.",
      ],
      es: [
        "Lo hice con Astro, en inglés y español.",
        "Uso los mismos tamaños de letra y espacios en todas las secciones.",
        "Las animaciones con GSAP se apagan sin JavaScript o con movimiento reducido.",
      ],
    },
    stack: ["Astro", "TypeScript", "Tailwind CSS", "GSAP"],
    liveUrl: "https://www.stevenampaiz.com",
  },
  {
    // Client work with private code: see the note on `benchmark-studio`.
    slug: "vidlog",
    client: "MILRD",
    title: "Vidlog",
    year: "2025",
    summary: {
      en: "A desktop app that records gameplay with every key and mouse movement, as training data for AI.",
      es: "Una app de escritorio que graba partidas con cada tecla y movimiento del mouse, como datos de entrenamiento para IA.",
    },
    built: {
      en: [
        "An Electron and React desktop app for Windows, macOS and Linux that updates itself.",
        "Uploads survive a closed app or a lost connection: each recording waits in a queue saved on disk.",
        "FastAPI API over PostgreSQL, with the video analysed later by a worker fed from a queue.",
      ],
      es: [
        "App de escritorio en Electron y React para Windows, macOS y Linux que se actualiza sola.",
        "Las subidas sobreviven a una app cerrada o a una conexión perdida: cada grabación espera en una cola guardada en disco.",
        "API en FastAPI sobre PostgreSQL, con el video analizado después por un worker que lee de una cola.",
      ],
    },
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "AWS S3",
      "SQS",
      "Clerk",
    ],
  },
  {
    // Client work with private code: see the note on `benchmark-studio`.
    slug: "lesson-graph",
    client: "MILRD",
    title: { en: "Lesson Graph", es: "Grafo de Lecciones" },
    year: "2025",
    summary: {
      en: "An editor I built where study flowcharts are drawn by hand or generated with AI.",
      es: "Un editor que hice donde los diagramas de estudio se dibujan a mano o se generan con IA.",
    },
    built: {
      en: [
        "The editor is in React and React Flow, with three layouts the author can switch between.",
        "A FastAPI service generates a flowchart from a prompt or attached files, always in the shape the editor expects.",
        "The same flowcharts feed an AI tutor, whose backend I worked on, and study bots on Telegram.",
      ],
      es: [
        "El editor está hecho en React y React Flow, con tres distribuciones entre las que el autor puede cambiar.",
        "Un servicio en FastAPI genera un diagrama desde una instrucción o archivos adjuntos, siempre con la forma que el editor espera.",
        "Los mismos diagramas alimentan un tutor de IA, en cuyo backend trabajé, y bots de estudio en Telegram.",
      ],
    },
    stack: [
      "React",
      "React Flow",
      "Dagre",
      "Zustand",
      "TypeScript",
      "Python",
      "FastAPI",
      "Django",
      "OpenAI",
    ],
  },
]

/** A project's name in `lang`. */
export function projectTitle(project: Project, lang: Lang): string {
  return typeof project.title === "string" ? project.title : project.title[lang]
}

/** The company a project was done for, as the Experience section names it. */
export function projectClient(
  project: Project,
  lang: Lang
): string | undefined {
  if (!project.client) return undefined
  const entry = experience.find((e) => e.short === project.client)
  if (!entry)
    throw new Error(`No experience entry for client: ${project.client}`)
  return entry.company[lang]
}

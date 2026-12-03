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
      en: "The app where I keep track of my own money in two currencies, on iPhone and the web, with an MCP server so Claude can work with it.",
      es: "La app donde llevo mis cuentas en dos monedas, en iPhone y en la web, con un servidor MCP para que Claude trabaje con ellas.",
    },
    built: {
      en: [
        "I made a SwiftUI iPhone app that keeps its data on the device, and a Next.js web app that works offline as a PWA.",
        "The two sync through a Hono API on AWS Lambda and Aurora DSQL, without losing a payment or a deletion.",
        "The same API runs an MCP server behind OAuth, so an assistant can read the ledger if you give it permission.",
      ],
      es: [
        "Hice una app de iPhone en SwiftUI que guarda sus datos en el dispositivo y una app web en Next.js que funciona sin conexión como PWA.",
        "Las dos se sincronizan con una API en Hono sobre AWS Lambda y Aurora DSQL, sin perder un pago ni un borrado.",
        "La misma API corre un servidor MCP detrás de OAuth, para que un asistente pueda leer tus cuentas si le das permiso.",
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
      en: "A home delivery app for Nicaragua. A business posts an order, a courier delivers it and the customer follows it on a map.",
      es: "Una app de entregas a domicilio para Nicaragua. El negocio publica el pedido, un repartidor lo lleva y el cliente lo sigue en el mapa.",
    },
    built: {
      en: [
        "The API is in Rust and Axum over PostgreSQL with PostGIS, and it's built to keep working when the courier loses signal.",
        "It's a single SvelteKit app that runs on the web and, through Tauri, on iOS and Android.",
        "I declared Google Cloud in Terraform, with Firebase for sign-in, Mapbox for maps and Bunny for photos.",
      ],
      es: [
        "La API está en Rust y Axum sobre PostgreSQL con PostGIS, y está hecha para seguir funcionando cuando el repartidor pierde la señal.",
        "Es una sola app en SvelteKit que corre en la web y, a través de Tauri, en iOS y Android.",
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
      en: "The backend of a shopping assistant that finds you the same product for less.",
      es: "El backend de un asistente de compras que te encuentra el mismo producto más barato.",
    },
    built: {
      en: [
        "FastAPI services, migrated from Flask, serve product and pricing data over HTTP and push results live over Socket.IO.",
        "Product data comes from Amazon, Walmart, Wayfair and eBay through a layer that tries each source in order, official APIs first and scraping providers after.",
        "PostgreSQL with async SQLAlchemy for users and products, and a Redis cache with distributed locks in front of the slow lookups.",
      ],
      es: [
        "Servicios en FastAPI, migrados desde Flask, sirven productos y precios por HTTP y envían los resultados en vivo por Socket.IO.",
        "Los datos de producto vienen de Amazon, Walmart, Wayfair y eBay a través de una capa que prueba cada fuente en orden, primero las APIs oficiales y después los proveedores de scraping.",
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
      en: "An AI interviewer to practise job interviews out loud and see how to improve each answer.",
      es: "Un entrevistador con IA para practicar entrevistas de trabajo en voz alta y ver cómo mejorar cada respuesta.",
    },
    built: {
      en: [
        "Three AI agents split the work. One plans, another interviews you by voice and the last one grades.",
        "I built a React web app and a FastAPI API, with the data in PostgreSQL.",
        "If you don't finish an interview, you still get feedback per topic, just no overall score.",
      ],
      es: [
        "Tres agentes de IA se reparten el trabajo. Uno planifica, otro te entrevista por voz y el último califica.",
        "Hice una app web en React y una API en FastAPI, con los datos en PostgreSQL.",
        "Si no terminas una entrevista, igual recibes comentarios por tema, solo que sin nota global.",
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
      en: "The site of a made-up sushi festival, in Japanese and Spanish, which began as an assignment for my Japanese class. Design by Daiara Flores, front end by me.",
      es: "La web de un festival de sushi inventado, en japonés y español, que nació de una tarea de mi clase de japonés. Diseño de Daiara Flores, front end mío.",
    },
    built: {
      en: [
        "I built all the front end from Daiara Flores's UX/UI design: Astro and Tailwind CSS, fluid from a phone to a wide desktop.",
        "There's a sushi train that moves on its own, slows down when you hover and can be dragged, plus a gallery, a poster carousel and a simulated reservation form.",
        "I deployed it on Vercel and cut the fonts down to the characters the site uses.",
      ],
      es: [
        "Hice todo el front end a partir del diseño UX/UI de Daiara Flores: Astro y Tailwind CSS, fluido desde un teléfono hasta un escritorio ancho.",
        "Tiene un tren de sushi que avanza solo, se frena al pasar el cursor y se puede arrastrar, además de una galería, un carrusel de afiches y un formulario de reserva simulado.",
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
      en: "A web platform to test AI agents on real desktops on AWS, and to write new tests just by describing them.",
      es: "Una plataforma web para probar agentes de IA en escritorios reales en AWS y crear pruebas nuevas con solo describirlas.",
    },
    built: {
      en: [
        "Adding a task doesn't take a programmer. The author uploads the files, a model writes the task and a real agent tries it on a fresh desktop before it's published.",
        "The code a model writes runs isolated, and every job has a budget for its model calls.",
        "The web app is React and the API is FastAPI, on AWS, all declared in Terraform and deployed from GitHub Actions.",
      ],
      es: [
        "Para crear una tarea no hace falta programar. El autor sube los archivos, un modelo escribe la tarea y un agente real la intenta en un escritorio nuevo antes de publicarse.",
        "El código que escribe un modelo corre aislado, y cada trabajo tiene un presupuesto para sus llamadas al modelo.",
        "La app web es React y la API es FastAPI, sobre AWS, todo declarado en Terraform y desplegado desde GitHub Actions.",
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
    // Lighthouse on v3 measured 2026-12-03 (mobile): all four categories 100.
    slug: "portfolio",
    title: "Portfolio",
    year: "2026",
    summary: {
      en: "This site. It's my portfolio, and I designed it like an album booklet.",
      es: "Este sitio. Es mi portfolio, y lo diseñé como el libreto de un disco.",
    },
    built: {
      en: [
        "I built it with Astro, in English and Spanish.",
        "I use the same type sizes and spacing in every section.",
        "The GSAP animations turn off if JavaScript is off or you prefer reduced motion.",
      ],
      es: [
        "Lo hice con Astro, en inglés y español.",
        "Uso los mismos tamaños de letra y espacios en todas las secciones.",
        "Las animaciones con GSAP se apagan si no hay JavaScript o si prefieres movimiento reducido.",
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
        "It's an Electron and React desktop app for Windows, macOS and Linux that updates itself.",
        "Closing the app or losing the connection doesn't lose an upload, because each recording waits in a queue saved on disk.",
        "The API is FastAPI over PostgreSQL, and a worker fed from a queue analyses the video later.",
      ],
      es: [
        "Es una app de escritorio en Electron y React para Windows, macOS y Linux que se actualiza sola.",
        "Si la app se cierra o se cae la conexión, no se pierde ninguna subida, porque cada grabación espera en una cola guardada en disco.",
        "La API es FastAPI sobre PostgreSQL, y un worker que lee de una cola analiza el video después.",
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
      en: "An editor for study flowcharts. You can draw them by hand or let AI generate them.",
      es: "Un editor de diagramas de estudio. Los puedes dibujar a mano o dejar que la IA los genere.",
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

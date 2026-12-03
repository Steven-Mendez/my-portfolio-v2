import cover from "@/assets/work/keepwell/cover.jpg"
import screens from "@/assets/work/keepwell/screens.jpg"
import type { Writeup } from "./types"

export const keepwell: Writeup = {
  slug: "keepwell",
  lead: {
    en: "A ledger in two currencies has to work with no signal and no account, and still agree with itself on the phone and on the web. Keepwell is the personal finance app I built around that: an iPhone app, a web app and the API that syncs them.",
    es: "Un libro de cuentas en dos monedas tiene que funcionar sin señal y sin cuenta, y aun así coincidir consigo mismo en el teléfono y en la web. Keepwell es la app de finanzas personales que construí alrededor de eso: una app de iPhone, una app web y la API que las sincroniza.",
  },
  pageTitle: {
    en: "Keepwell: a personal finance ledger on iPhone and the web",
    es: "Keepwell: un libro de cuentas personal en iPhone y la web",
  },
  description: {
    en: "How I built Keepwell, a personal finance ledger for two currencies: a SwiftUI iPhone app, a Next.js web app and a Hono API on AWS that syncs them, with an MCP server.",
    es: "Cómo construí Keepwell, un libro de cuentas personal para dos monedas: una app de iPhone en SwiftUI, una app web en Next.js y una API en Hono sobre AWS que las sincroniza, con un servidor MCP.",
  },
  // The home page's tile picture: real captures (the iPhone app and the web app, sample data).
  cover: {
    image: cover,
    alt: {
      en: "Captures with sample data: the iPhone app's Home in front of the web app's Home",
      es: "Capturas con datos de ejemplo: la pantalla de inicio de la app de iPhone delante de la de la app web",
    },
  },
  mood: { opening: "navy" },
  role: {
    en: "Full-stack and iOS engineer",
    es: "Ingeniero full stack e iOS",
  },
  published: "2026-12-02",
  updated: "2026-12",
  chapters: [
    {
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Keepwell is the ledger I built for my own money, which I keep in two currencies. I gave it strict rules: every amount is an exact decimal with its ISO 4217 code, and it never adds up amounts in different currencies.",
            es: "Keepwell es el libro de cuentas que hice para mi propio dinero, que tengo en dos monedas. Le puse reglas estrictas: cada monto es un decimal exacto con su código ISO 4217, y nunca suma montos de monedas distintas.",
          },
        },
        {
          type: "p",
          text: {
            en: "I wanted the data to live on the device, work offline and still match when the same person opens the iPhone app and the web app.",
            es: "Quería que los datos vivieran en el dispositivo, funcionaran sin conexión y aun así coincidieran cuando la misma persona abre la app de iPhone y la web.",
          },
        },
      ],
    },
    {
      heading: { en: "What I built", es: "Lo que construí" },
      blocks: [
        {
          type: "p",
          text: {
            en: "It's three public repositories. **keepwell-ios** is the iPhone app, in Swift and SwiftUI, with SwiftData on the device and widgets. **keepwell-web** is the same app for the browser, installable as a PWA, with its data in IndexedDB. **keepwell-api** syncs the two.",
            es: "Son tres repositorios públicos. **keepwell-ios** es la app de iPhone, en Swift y SwiftUI, con SwiftData en el dispositivo y widgets. **keepwell-web** es la misma app para el navegador, instalable como PWA, con sus datos en IndexedDB. **keepwell-api** sincroniza las dos.",
          },
        },
        { type: "custom", component: "RepoLinks" },
        {
          type: "figure",
          image: screens,
          alt: {
            en: "The iPhone app's Home with its net worth, quick actions and recent movements, next to the web app's Summary with its cash flow chart and spending by category",
            es: "La pantalla de inicio de la app de iPhone con su patrimonio neto, acciones rápidas y movimientos recientes, junto al Resumen de la app web con su gráfico de flujo de caja y los gastos por categoría",
          },
          caption: {
            en: "Real captures, with sample data: the iPhone app running its built-in sample data in the Simulator, and the web app with a small invented ledger.",
            es: "Capturas reales, con datos de ejemplo: la app de iPhone con sus datos de ejemplo integrados en el Simulador, y la app web con un pequeño libro inventado.",
          },
        },
        {
          type: "p",
          text: {
            en: "Without an account, everything stays on the device. An optional, invite-only account turns sync on. The same API also runs an MCP server, so Claude can work over the ledger, with the permission the person grants.",
            es: "Sin cuenta, todo se queda en el dispositivo. Una cuenta opcional, solo por invitación, activa la sincronización. La misma API también corre un servidor MCP, para que Claude trabaje sobre el libro con el permiso que la persona dé.",
          },
        },
        {
          type: "custom",
          component: "McpSession",
          caption: {
            en: "A drawing of a conversation in Claude Desktop, not a recording. The tools and the views they draw inside the chat are the real ones; the amounts are invented.",
            es: "Un dibujo de una conversación en Claude Desktop, no una grabación. Las herramientas y las vistas que dibujan dentro del chat son las reales; los montos son inventados.",
          },
        },
      ],
    },
    {
      heading: { en: "The hard part", es: "Lo difícil" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Both apps keep the whole ledger, and getting them to converge without losing a payment showed me gaps in my own domain:",
            es: "Las dos apps guardan el libro completo, y lograr que converjan sin perder un pago me mostró huecos en mi propio dominio:",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**A loan's payments lived in an array on the loan.** A payment made on the other device could be overwritten, so I made each payment its own row.",
              "**Recurring payments got random ids.** Two offline devices would create the same rent twice. Now the id comes from the rule and the occurrence, so it's the same row everywhere.",
              "**A deletion is final.** A later save can't bring a deleted row back.",
              "**A clock that runs ahead can't win.** The server bounds each change's time by its own clock.",
            ],
            es: [
              "**Los pagos de un préstamo vivían en una lista dentro del préstamo.** Un pago hecho en el otro dispositivo podía sobrescribirse, así que hice de cada pago su propia fila.",
              "**Los pagos recurrentes tenían ids al azar.** Dos dispositivos sin conexión creaban el mismo alquiler dos veces. Ahora el id sale de la regla y de la ocurrencia, así que es la misma fila en todos lados.",
              "**Un borrado es definitivo.** Un guardado posterior no puede revivir una fila borrada.",
              "**Un reloj adelantado no gana.** El servidor acota la hora de cada cambio con su propio reloj.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "Architecture", es: "Arquitectura" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "**iPhone:** Clean Architecture by feature. Each feature is three Swift packages (Domain, Data, Presentation), so the compiler enforces the boundaries.",
              "**Web:** the iPhone domain ported to TypeScript, over IndexedDB with a sync outbox.",
              "**API:** Hono on a single AWS Lambda, Drizzle over Aurora DSQL, Terraform for the infrastructure. A lint rule fails a forbidden import between layers.",
            ],
            es: [
              "**iPhone:** Clean Architecture por funcionalidad. Cada una son tres paquetes de Swift (Domain, Data, Presentation), así que el compilador hace cumplir las fronteras.",
              "**Web:** el dominio del iPhone portado a TypeScript, sobre IndexedDB con una cola de envío para la sincronización.",
              "**API:** Hono en una sola AWS Lambda, Drizzle sobre Aurora DSQL, Terraform para la infraestructura. Una regla de lint rompe la compilación ante un import prohibido entre capas.",
            ],
          },
        },
        {
          type: "p",
          text: {
            en: "The domain exists three times, and I never edit the API's copy of the web one. Shared test fixtures run in all three suites, so a copy that drifts fails a test.",
            es: "El dominio existe tres veces, y nunca edito la copia que tiene la API del de la web. Los mismos datos de prueba corren en las tres suites, así que una copia que se desvía rompe una prueba.",
          },
        },
      ],
    },
    {
      heading: { en: "What I learned", es: "Lo que aprendí" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "**Put the rule where a tool enforces it.** Package boundaries and a lint rule hold the layers; my memory does not.",
              "**The same event must be the same row.** Ids derived from the rule and the occurrence let two offline devices agree.",
              "**Test copies against each other.** Shared fixtures turn a silent drift into a failing test.",
            ],
            es: [
              "**Pon la regla donde una herramienta la haga cumplir.** Las fronteras de los paquetes y una regla de lint sostienen las capas; mi memoria no.",
              "**El mismo evento debe ser la misma fila.** Los ids derivados de la regla y la ocurrencia dejan que dos dispositivos sin conexión coincidan.",
              "**Prueba las copias entre sí.** Los datos de prueba compartidos convierten una desviación silenciosa en una prueba que falla.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "Stack", es: "Stack" },
      blocks: [
        {
          type: "sheet",
          rows: [
            {
              name: "Swift · SwiftUI · SwiftData",
              why: {
                en: "The iPhone app and its widgets, with the data on the device.",
                es: "La app de iPhone y sus widgets, con los datos en el dispositivo.",
              },
            },
            {
              name: "Next.js · React · Tailwind CSS",
              why: {
                en: "The web app, installable and offline, on Vercel.",
                es: "La app web, instalable y sin conexión, en Vercel.",
              },
            },
            {
              name: "Hono",
              why: {
                en: "The API: one app that runs on Lambda and locally.",
                es: "La API: una sola app que corre en Lambda y en local.",
              },
            },
            {
              name: "Drizzle · PostgreSQL",
              why: {
                en: "The schema and queries, on Aurora DSQL in production and Postgres locally.",
                es: "El esquema y las consultas, en Aurora DSQL en producción y Postgres en local.",
              },
            },
            {
              name: "Better Auth · MCP",
              why: {
                en: "Sign-in, and OAuth for the MCP server.",
                es: "El acceso, y OAuth para el servidor MCP.",
              },
            },
            {
              name: "AWS · Terraform · GitHub Actions",
              why: {
                en: "The infrastructure and the pipeline that deploys it.",
                es: "La infraestructura y el pipeline que la despliega.",
              },
            },
          ],
        },
      ],
    },
  ],
}

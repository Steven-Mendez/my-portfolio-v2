import cover from "@/assets/work/keepwell/cover.jpg"
import screens from "@/assets/work/keepwell/screens.jpg"
import type { Writeup } from "./types"

export const keepwell: Writeup = {
  slug: "keepwell",
  lead: {
    en: "Keepwell is where I keep track of my own money, which sits in two currencies. It's an iPhone app, a web app and the API that syncs them, and it works with no signal and no account.",
    es: "Keepwell es la app donde llevo mis cuentas, que están en dos monedas. Tiene app de iPhone, app web y una API que las sincroniza, y funciona sin señal y sin cuenta.",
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
      heading: {
        en: "Two currencies, one ledger",
        es: "Dos monedas, un libro",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Keepwell never adds up amounts in different currencies: every amount is an exact decimal with its ISO 4217 code.",
            es: "Keepwell nunca suma montos de monedas distintas: cada monto es un decimal exacto con su código ISO 4217.",
          },
        },
        {
          type: "p",
          text: {
            en: "The data lives on the device and the app works offline. Even so, the iPhone and the web have to show the same thing.",
            es: "Los datos viven en el dispositivo y la app funciona sin conexión. Aun así, el iPhone y la web tienen que mostrar lo mismo.",
          },
        },
      ],
    },
    {
      heading: { en: "Three repositories", es: "Tres repositorios" },
      blocks: [
        {
          type: "p",
          text: {
            en: "It's three public repos. **keepwell-ios** is the iPhone app, in Swift and SwiftUI, with SwiftData and widgets. **keepwell-web** is the same app in the browser, installable as a PWA, with its data in IndexedDB. **keepwell-api** is what syncs them.",
            es: "Son tres repositorios públicos. **keepwell-ios** es la app de iPhone, en Swift y SwiftUI, con SwiftData y widgets. **keepwell-web** es la misma app en el navegador, instalable como PWA, con sus datos en IndexedDB. **keepwell-api** es la que las sincroniza.",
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
            en: "Real captures with sample data: the iPhone app in the Simulator and the web app.",
            es: "Capturas reales con datos de ejemplo: la app de iPhone en el Simulador y la app web.",
          },
        },
        {
          type: "p",
          text: {
            en: "You don't need an account: without one, everything stays on your device. The account is optional and invite-only, and it's what turns sync on.",
            es: "No necesitas cuenta: sin ella, todo se queda en tu dispositivo. La cuenta es opcional, solo por invitación, y es la que activa la sincronización.",
          },
        },
      ],
    },
    {
      heading: { en: "Letting Claude in", es: "Dejar entrar a Claude" },
      blocks: [
        {
          type: "p",
          text: {
            en: "The same API runs an MCP server. With your permission, Claude can work directly on your ledger.",
            es: "La misma API corre un servidor MCP. Con tu permiso, Claude puede trabajar directamente sobre tus cuentas.",
          },
        },
        {
          type: "custom",
          component: "McpSession",
          caption: {
            en: "A drawing of a conversation in Claude Desktop, not a recording. The tools and the views are the real ones; the amounts are made up.",
            es: "Un dibujo de una conversación en Claude Desktop, no una grabación. Las herramientas y las vistas son las reales; los montos, inventados.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Making two copies agree",
        es: "Que dos copias coincidan",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Both apps keep the whole ledger. The hard part was getting the two copies to agree without losing a payment, and that's where the gaps in my own model showed up.",
            es: "Las dos apps guardan el libro completo. Lo difícil fue que las dos copias coincidieran sin perder un pago, y ahí aparecieron los huecos de mi propio modelo.",
          },
        },
        {
          type: "p",
          text: {
            en: "A loan's payments lived in an array on the loan, and a payment made on the other device could overwrite it. Now each payment is its own row. Recurring payments had random ids, so two offline devices would each create this month's rent. Now the id comes from the rule and the occurrence, and the same event is the same row everywhere.",
            es: "Los pagos de un préstamo vivían en una lista dentro del préstamo, y un pago hecho en el otro dispositivo podía pisarla. Ahora cada pago es su propia fila. Los pagos recurrentes tenían ids al azar: dos dispositivos sin conexión creaban cada uno el alquiler del mes. Ahora el id sale de la regla y de la ocurrencia, y el mismo evento es la misma fila en todos lados.",
          },
        },
        {
          type: "p",
          text: {
            en: "Two more rules. A deletion is final: a later save can't bring the row back. And a clock that runs ahead can't win, because the server bounds each change's time with its own.",
            es: "Dos reglas más. Un borrado es definitivo: un guardado posterior no revive la fila. Y un reloj adelantado no gana, porque el servidor acota la hora de cada cambio con la suya.",
          },
        },
      ],
    },
    {
      heading: {
        en: "One domain, three copies",
        es: "Un dominio, tres copias",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The iPhone app uses Clean Architecture by feature: each one is three Swift packages (Domain, Data, Presentation), and the compiler enforces the boundaries. The web app is that same domain ported to TypeScript, over IndexedDB with a sync outbox. The API is Hono on a single Lambda, with Drizzle over Aurora DSQL and Terraform; there, a lint rule fails the build when a layer imports what it shouldn't.",
            es: "La app de iPhone usa Clean Architecture por funcionalidad: cada una son tres paquetes de Swift (Domain, Data, Presentation), y el compilador hace respetar las fronteras. La app web es ese mismo dominio portado a TypeScript, sobre IndexedDB y con una cola de envío para sincronizar. La API es Hono en una sola Lambda, con Drizzle sobre Aurora DSQL y Terraform; ahí, una regla de lint rompe el build si una capa importa lo que no debe.",
          },
        },
        {
          type: "p",
          text: {
            en: "So the domain exists three times, and I never hand-edit the API's copy of the web one. To keep them from drifting, the same test fixtures run in all three suites: if one copy changes, a test fails.",
            es: "El dominio existe entonces tres veces, y la copia que la API tiene del de la web nunca la edito a mano. Para que no se desvíen, los mismos datos de prueba corren en las tres suites: si una copia cambia, falla una prueba.",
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
                es: "El inicio de sesión, y OAuth para el servidor MCP.",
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

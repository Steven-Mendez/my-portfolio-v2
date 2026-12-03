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
      heading: {
        en: "Two currencies, one ledger",
        es: "Dos monedas, un libro",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "I keep my money in two currencies, so I built the ledger I wanted for it. The rules are strict: every amount is an exact decimal with its ISO 4217 code, and Keepwell never adds up amounts in different currencies.",
            es: "Tengo mi dinero en dos monedas, así que hice el libro de cuentas que quería para él. Las reglas son estrictas: cada monto es un decimal exacto con su código ISO 4217, y Keepwell nunca suma montos de monedas distintas.",
          },
        },
        {
          type: "p",
          text: {
            en: "I also wanted the data to live on the device and work offline, and still match when the same person opens the iPhone app and the web app.",
            es: "También quería que los datos vivieran en el dispositivo y funcionaran sin conexión, y que aun así coincidieran cuando la misma persona abre la app de iPhone y la web.",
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
            en: "It ended up as three public repos. **keepwell-ios** is the iPhone app, in Swift and SwiftUI, with SwiftData on the device and widgets. **keepwell-web** is the same app for the browser, installable as a PWA, with its data in IndexedDB. **keepwell-api** is what syncs the two.",
            es: "Terminó siendo tres repositorios públicos. **keepwell-ios** es la app de iPhone, en Swift y SwiftUI, con SwiftData en el dispositivo y widgets. **keepwell-web** es la misma app para el navegador, instalable como PWA, con sus datos en IndexedDB. **keepwell-api** es lo que sincroniza las dos.",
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
            en: "You don't need an account to use it, and without one everything stays on the device. Sync is switched on by an optional account, which is invite-only.",
            es: "No necesitas una cuenta para usarla, y sin ella todo se queda en el dispositivo. La sincronización se activa con una cuenta opcional, que es solo por invitación.",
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
            en: "The same API also runs an MCP server, so Claude can work over the ledger, with the permission the person grants.",
            es: "La misma API también corre un servidor MCP, para que Claude trabaje sobre el libro con el permiso que la persona dé.",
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
      heading: {
        en: "Making two copies agree",
        es: "Que dos copias coincidan",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Both apps keep the whole ledger, so the real work was getting them to converge without losing a payment. Doing it showed me gaps in my own domain.",
            es: "Las dos apps guardan el libro completo, así que el trabajo de verdad fue lograr que converjan sin perder un pago. Al hacerlo vi huecos en mi propio dominio.",
          },
        },
        {
          type: "p",
          text: {
            en: "A loan's payments lived in an array on the loan, so a payment made on the other device could be overwritten. I made each payment its own row. Recurring payments had random ids, which meant two offline devices would each create the same rent. Now the id comes from the rule and the occurrence, so it's the same row everywhere. The rule I took from that: the same event has to be the same row.",
            es: "Los pagos de un préstamo vivían en una lista dentro del préstamo, así que un pago hecho en el otro dispositivo podía sobrescribirse. Hice de cada pago su propia fila. Los pagos recurrentes tenían ids al azar, y por eso dos dispositivos sin conexión creaban cada uno el mismo alquiler. Ahora el id sale de la regla y de la ocurrencia, así que es la misma fila en todos lados. De ahí saqué la regla: el mismo evento tiene que ser la misma fila.",
          },
        },
        {
          type: "p",
          text: {
            en: "Two more rules close the gaps. A deletion is final, so a later save can't bring a deleted row back. And a clock that runs ahead can't win, because the server bounds each change's time by its own clock.",
            es: "Otras dos reglas cierran los huecos. Un borrado es definitivo, así que un guardado posterior no puede revivir una fila borrada. Y un reloj adelantado no gana, porque el servidor acota la hora de cada cambio con su propio reloj.",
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
            en: "The iPhone app uses Clean Architecture by feature. Each feature is three Swift packages (Domain, Data, Presentation), so the compiler enforces the boundaries. The web app is the iPhone domain ported to TypeScript, over IndexedDB with a sync outbox. The API is Hono on a single AWS Lambda, with Drizzle over Aurora DSQL and Terraform for the infrastructure, and a lint rule fails a forbidden import between layers.",
            es: "La app de iPhone usa Clean Architecture por funcionalidad. Cada una son tres paquetes de Swift (Domain, Data, Presentation), así que el compilador hace cumplir las fronteras. La app web es el dominio del iPhone portado a TypeScript, sobre IndexedDB con una cola de envío para la sincronización. La API es Hono en una sola AWS Lambda, con Drizzle sobre Aurora DSQL y Terraform para la infraestructura, y una regla de lint rompe la compilación ante un import prohibido entre capas.",
          },
        },
        {
          type: "p",
          text: {
            en: "That means the domain exists three times, and I never edit the API's copy of the web one. Shared test fixtures run in all three suites, so a copy that drifts fails a test. I'd rather put a rule where a tool enforces it than trust my memory.",
            es: "Eso significa que el dominio existe tres veces, y nunca edito la copia que tiene la API del de la web. Los mismos datos de prueba corren en las tres suites, así que una copia que se desvía rompe una prueba. Prefiero poner una regla donde una herramienta la haga cumplir que fiarme de mi memoria.",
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

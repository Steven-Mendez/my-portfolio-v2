import cover from "@/assets/work/keepwell/cover.jpg"
import screens from "@/assets/work/keepwell/screens.jpg"
import type { Writeup } from "./types"

export const keepwell: Writeup = {
  slug: "keepwell",
  lead: {
    en: "I keep my money in two currencies, and I wanted one place to keep track of all of it, on my phone and on my computer, that I could trust even with no signal. So I built Keepwell for myself, and I use it every day. It's an iPhone app, a web app and an API that keeps the two in sync, and it works with no signal and without an account.",
    es: "Mi dinero está en dos monedas, y quería un solo lugar para llevar todas mis cuentas, en el teléfono y en la compu, en el que pudiera confiar aunque no tuviera señal. Así que hice Keepwell para mí, y la uso todos los días. Tiene una app de iPhone, una app web y una API que las mantiene sincronizadas, y funciona sin señal y sin necesidad de cuenta.",
  },
  pageTitle: {
    en: "Keepwell: a personal finance ledger on iPhone and the web",
    es: "Keepwell: un libro de cuentas personal en iPhone y la web",
  },
  description: {
    en: "How I built Keepwell, my personal finance ledger for two currencies, with a SwiftUI iPhone app, a Next.js web app, a Hono API on AWS that syncs them and an MCP server.",
    es: "Cómo hice Keepwell, mi libro de cuentas personal en dos monedas, con una app de iPhone en SwiftUI, una app web en Next.js, una API en Hono sobre AWS que las sincroniza y un servidor MCP.",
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
        en: "Why I built it",
        es: "Por qué la hice",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "In a money app, the numbers have to be right or nothing else matters. So the first rule I set was that Keepwell never adds up amounts in different currencies, because that would be like adding apples and oranges. Every amount is stored as an exact decimal, next to its currency code from ISO 4217, the standard three-letter codes like USD.",
            es: "En una app de dinero, si los números no cuadran, lo demás no importa. Por eso la primera regla que me puse fue que Keepwell nunca sumara montos de monedas distintas, porque sería como sumar peras con manzanas. Cada monto se guarda como un decimal exacto, junto con el código de su moneda según ISO 4217, los códigos estándar de tres letras como USD.",
          },
        },
        {
          type: "p",
          text: {
            en: "I also wanted it to work offline, because a ledger is only useful if you can use it wherever you are. So the data lives on your device, and the app opens and works even without signal. The catch is that the iPhone and the web each keep their own copy, and they still have to show the same numbers. That ended up being the hardest part of the whole project, and I'll get to it further down.",
            es: "También quería que funcionara sin conexión, porque un libro de cuentas solo sirve si lo puedes usar donde estés. Por eso los datos viven en tu dispositivo, y la app abre y funciona aunque no tengas señal. El detalle es que el iPhone y la web guardan cada uno su propia copia, y aun así tienen que mostrar los mismos números. Eso terminó siendo lo más difícil de todo el proyecto, y te lo cuento más abajo.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Three apps, three repos",
        es: "Tres apps, tres repositorios",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "I split it into three public repos. **keepwell-ios** is the iPhone app, written in Swift and SwiftUI, with SwiftData for storage and widgets. **keepwell-web** is the same app in the browser. You can install it as a PWA, which is a website that installs and behaves like an app, and it keeps its data in IndexedDB, the browser's own database. **keepwell-api** is the server that keeps the two in sync.",
            es: "Lo dividí en tres repositorios públicos. **keepwell-ios** es la app de iPhone, hecha en Swift y SwiftUI, con SwiftData para guardar los datos y con widgets. **keepwell-web** es la misma app en el navegador. Se puede instalar como PWA, que es una página web que se instala y se comporta como una app, y guarda sus datos en IndexedDB, la base de datos del propio navegador. **keepwell-api** es el servidor que mantiene las dos sincronizadas.",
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
            en: "I decided you shouldn't need an account to use it. Without one, everything simply stays on your device, and nobody else holds your data. The account is optional and invite-only, and its only job is to turn on sync between your devices.",
            es: "Decidí que no hiciera falta una cuenta para usarla. Sin cuenta, todo se queda en tu dispositivo y nadie más tiene tus datos. La cuenta es opcional, solo por invitación, y lo único que hace es activar la sincronización entre tus dispositivos.",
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
            en: 'The same API also runs an MCP server. MCP is a standard way to connect an AI assistant to an app\'s tools, a bit like a plug that any assistant can use. It sits behind OAuth, the same kind of permission screen you see with "Sign in with Google", so with your permission Claude can read and work directly on your ledger. This is actually how I use Keepwell most of the time. I send Claude my invoices, paid receipts and bank statements, and it enters them for me. Entering things by hand is comfortable too, but this is much faster.',
            es: 'La misma API también corre un servidor MCP. MCP es una forma estándar de conectar un asistente de IA con las herramientas de una app, algo así como un enchufe que cualquier asistente puede usar. Está detrás de OAuth, el mismo tipo de pantalla de permiso que ves con "Iniciar sesión con Google", así que, con tu permiso, Claude puede leer y trabajar directamente sobre tus cuentas. De hecho, así es como más uso Keepwell. Le mando a Claude mis facturas, los comprobantes de lo que pagué y los estados de cuenta del banco, y él los registra por mí. Anotarlos a mano también es cómodo, pero así es mucho más rápido.',
          },
        },
        {
          type: "custom",
          component: "McpSession",
          caption: {
            en: "This is a drawing of a conversation in Claude Desktop, not a recording. The tools and the views are the real ones, but the amounts are made up.",
            es: "Es un dibujo de una conversación en Claude Desktop, no una grabación. Las herramientas y las vistas son las reales, pero los montos son inventados.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Getting two copies to agree",
        es: "Que dos copias coincidan",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Both apps keep the whole ledger. Syncing them is like two people keeping the same notebook and comparing pages every so often: if they each wrote something different on the same line, someone has to decide what stays. Losing a payment was the one thing the app could never do, and getting the two copies to agree without that happening is what cost me the most, and that's where I found the gaps in my own data model.",
            es: "Las dos apps guardan el libro completo. Sincronizarlas es como si dos personas llevaran el mismo cuaderno y cada cierto tiempo compararan las páginas: si cada una escribió algo distinto en la misma línea, alguien tiene que decidir qué se queda. Perder un pago era lo único que la app no podía hacer nunca, y lograr que las dos copias coincidieran sin que eso pasara fue lo que más me costó, y ahí me encontré con los huecos de mi propio modelo de datos.",
          },
        },
        {
          type: "p",
          text: {
            en: "At first, a loan's payments lived in a list inside the loan, so a payment made on the other device could overwrite the whole list. I changed it so each payment is its own row. Recurring payments also had random ids, so two devices that were offline would each create this month's rent. Now the id is built from the rule and which repetition of it this is, so the same payment is the same row everywhere.",
            es: "Al principio, los pagos de un préstamo vivían en una lista dentro del préstamo, así que un pago hecho en el otro dispositivo podía pisar la lista entera. Lo cambié para que cada pago sea su propia fila. Los pagos recurrentes también tenían ids al azar, y dos dispositivos sin conexión creaban cada uno el alquiler del mes. Ahora el id se arma con la regla y con cuál de sus repeticiones es, así que el mismo pago es la misma fila en todos lados.",
          },
        },
        {
          type: "p",
          text: {
            en: "I added two more rules. A deletion is final, so a later save from another device can't bring the row back. And a device whose clock runs ahead can't win every argument, because the server checks the time of each change against its own clock.",
            es: "También agregué dos reglas más. Un borrado es definitivo, así que un guardado posterior desde otro dispositivo no puede revivir la fila. Y un dispositivo con el reloj adelantado no puede ganar siempre, porque el servidor compara la hora de cada cambio con la suya.",
          },
        },
      ],
    },
    {
      heading: {
        en: "The same rules, three times",
        es: "Las mismas reglas, tres veces",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "For the iPhone app I used Clean Architecture by feature. In plain words, each feature is split into layers so the money rules don't depend on screens or databases: three Swift packages called Domain, Data and Presentation, and the compiler won't let one cross into another where it shouldn't. The web app is that same domain ported to TypeScript, on top of IndexedDB, with an outbox, a queue of changes waiting to be sent. The API is Hono running on a single AWS Lambda, with Drizzle over Aurora DSQL and the infrastructure in Terraform. There, a lint rule fails the build if a layer imports something it shouldn't.",
            es: "En la app de iPhone usé Clean Architecture por funcionalidad. Dicho fácil, cada funcionalidad se separa en capas para que las reglas del dinero no dependan de las pantallas ni de la base de datos: son tres paquetes de Swift llamados Domain, Data y Presentation, y el compilador no deja que uno se meta donde no debe. La app web es ese mismo dominio portado a TypeScript, sobre IndexedDB, con una cola de envío, una fila de cambios esperando a salir. La API es Hono corriendo en una sola Lambda de AWS, con Drizzle sobre Aurora DSQL y la infraestructura en Terraform. Ahí, una regla de lint rompe el build si una capa importa algo que no debe.",
          },
        },
        {
          type: "p",
          text: {
            en: "That was a trade-off I chose on purpose. It means the domain, the core rules of the app, exists three times, and I never hand-edit the API's copy of the web one. To keep them from drifting apart, the same test data runs in all three test suites, so if one copy changes behaviour, a test fails right away. The biggest thing I took from this project is that sync is mostly a question of how you model the data, not of the network.",
            es: "Fue un costo que acepté a propósito. Significa que el dominio, las reglas de fondo de la app, existe tres veces, y la copia que la API tiene del de la web nunca la edito a mano. Para que no se vayan separando, los mismos datos de prueba corren en las tres suites de pruebas, así que si una copia cambia su comportamiento, una prueba falla enseguida. Lo que más me llevo de este proyecto es que sincronizar es sobre todo una cuestión de cómo modelas los datos, no de la red.",
          },
        },
        {
          type: "p",
          text: {
            en: "Keepwell isn't on the App Store yet, but it has already changed how I handle my money. Now I know where I spend the most and on which days, and how to make my money go further. My personal finances are better for it, and I'm very happy with how it turned out. A few friends are trying it in the TestFlight beta and they're happy with it too, especially with how it helps them manage their subscriptions.",
            es: "Keepwell todavía no está en la App Store, pero ya cambió cómo manejo mi dinero. Ahora sé en qué gasto más y qué días gasto más, y cómo sacarle más provecho a mi plata. Mis finanzas personales mejoraron, y estoy muy contento con cómo quedó. Algunos amigos la están probando en la beta de TestFlight y también están contentos, sobre todo con la gestión de suscripciones.",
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
                en: "The API, a single app that runs on Lambda and locally.",
                es: "La API, una sola app que corre en Lambda y en local.",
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

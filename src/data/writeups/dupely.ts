import dpAppScreens from "@/assets/work/dupely/app-screens.jpg"
import type { Writeup } from "./types"

export const dupely: Writeup = {
  // A public product with private code. The screens are crops of its public
  // App Store listing, credited to its owners; the backend's architecture
  // is drawn in `design/client-work/`. No code and no internal figures.
  slug: "dupely",
  lead: {
    en: "Dupely is a shopping assistant: while you look at a product, it finds the same item sold for less and scores how close each match is. I worked on its backend from December 2025 to April 2026, through WERN.",
    es: "Dupely es un asistente de compras: mientras ves un producto, encuentra el mismo artículo a menor precio y le pone un puntaje a qué tan parecida es cada coincidencia. Trabajé en su backend de diciembre de 2025 a abril de 2026, a través de WERN.",
  },
  pageTitle: {
    en: "Dupely: FastAPI Backend for a Shopping Assistant",
    es: "Dupely: backend en FastAPI de un asistente de compras",
  },
  description: {
    en: "How I worked on the backend of Dupely, a shopping assistant that finds the same product for less: FastAPI, live results over Socket.IO, product data from several marketplaces, PostgreSQL and Redis.",
    es: "Cómo trabajé en el backend de Dupely, un asistente de compras que encuentra el mismo producto a menor precio: FastAPI, resultados en vivo por Socket.IO, datos de producto de varios marketplaces, PostgreSQL y Redis.",
  },
  cover: {
    image: dpAppScreens,
    alt: {
      en: "Three screens of the Dupely mobile app, from its public App Store listing: a progress ring while it scans for matches, a list of matches with a DupeScore of 97, and the details of one match with its savings, reviews, rating and seller information.",
      es: "Tres pantallas de la app móvil de Dupely, de su ficha pública en la App Store: un anillo de progreso mientras busca coincidencias, una lista de coincidencias con un DupeScore de 97, y el detalle de una coincidencia con su ahorro, reseñas, calificación e información del vendedor.",
    },
  },
  role: {
    en: "Back-end developer, contract via WERN",
    es: "Desarrollador backend, contrato a través de WERN",
  },
  published: "2026-12-02",
  updated: "2026-12",
  mood: { opening: "ink" },
  chapters: [
    {
      heading: {
        en: "Same product, lower price",
        es: "Mismo producto, menor precio",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Dupely starts from something most of us have run into: the same product is often sold under several names at very different prices, and you only see the listing you landed on. Dupely finds the other listings of the same item and gives each one a score, the DupeScore, so you can tell a real match from a lookalike.",
            es: "Dupely parte de algo con lo que casi todos nos hemos topado: el mismo producto muchas veces se vende con varios nombres a precios muy distintos, y tú solo ves la publicación a la que llegaste. Dupely encuentra las otras publicaciones del mismo artículo y le da a cada una un puntaje, el DupeScore, para que distingas una coincidencia real de un parecido.",
          },
        },
      ],
    },
    {
      heading: { en: "Where I came in", es: "Dónde entré yo" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Dupely is a browser extension and a mobile app with a backend behind them. It belongs to its owners, and so do its name, its logo and the screens on this page, which are crops of its public App Store listing. I was a contractor in a team of five, working on the backend, and I own no part of it. The code is private.",
            es: "Dupely es una extensión de navegador y una app móvil con un backend detrás. Es de sus dueños, igual que su nombre, su logo y las pantallas de esta página, que son recortes de su ficha pública en la App Store. Yo era contratista en un equipo de cinco, en el backend, y no soy dueño de ninguna parte. El código es privado.",
          },
        },
        {
          type: "p",
          text: {
            en: "The scoring was already there, designed by others. What I took was everything it depends on: the product data, the routes the apps call, the database and the cache. It was four months and 105 commits, the second most on the team.",
            es: "El puntaje ya existía, diseñado por otros. Yo me quedé con todo aquello de lo que depende: los datos de producto, las rutas que llaman las apps, la base de datos y la caché. Fueron cuatro meses y 105 commits, la segunda cifra más alta del equipo.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**HTTP, not only live.** I added evaluating and searching over HTTP, with end-to-end tests.",
              "**The wishlist.** It keeps the product as it was when saved.",
              "**Flask to FastAPI.** I laid the base of the migration and made database access asynchronous.",
            ],
            es: [
              "**HTTP, no solo en vivo.** Agregué evaluar y buscar por HTTP, con pruebas de punta a punta.",
              "**La lista de deseos.** Guarda el producto como estaba al guardarlo.",
              "**De Flask a FastAPI.** Puse la base de la migración e hice asíncrono el acceso a la base de datos.",
            ],
          },
        },
        {
          type: "custom",
          component: "TrustScreens",
          span: "column",
          caption: {
            en: "The Trust This Dupe block under the score. Some of this data comes from fields I added to the API: units sold in a month, seller information and whether shoppers keep the item. Images: Dupely's App Store listing.",
            es: "El bloque Trust This Dupe, debajo del puntaje. Parte de estos datos sale de campos que agregué a la API: unidades vendidas en un mes, información del vendedor y si quienes compran se quedan con el artículo. Imágenes: ficha de Dupely en la App Store.",
          },
          text: {
            en: [
              "Bought in past month: 800+. Units sold in a month. Seller Rating: 90%. Seller information. Shoppers usually keep this item. Whether shoppers keep the item.",
            ],
            es: [
              "Bought in past month: 800+. Unidades vendidas en un mes. Seller Rating: 90%. Información del vendedor. Shoppers usually keep this item. Si quienes compran se quedan con el artículo.",
            ],
          },
        },
      ],
    },
    {
      heading: {
        en: "Every source can go down",
        es: "Toda fuente se puede caer",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Each marketplace is read through more than one source: official APIs first, scraping providers after. When one fails, the next takes over, and the rest of the backend never finds out which one answered.",
            es: "Cada marketplace se lee por más de una fuente: primero las APIs oficiales y después los proveedores de scraping. Cuando una falla, sigue la siguiente, y el resto del backend nunca se entera de cuál respondió.",
          },
        },
        {
          type: "custom",
          component: "FallbackBand",
          span: "bleed",
          tone: "ink",
          caption: {
            en: "The chain at two levels: between sources, and inside one page. A drawing of the idea, not a capture.",
            es: "La cadena en dos niveles: entre fuentes, y dentro de una página. Un dibujo de la idea, no una captura.",
          },
          text: {
            en: [
              "Between sources: official APIs, then scraping providers (Oxylabs, Bright Data). Inside one page: structured data, attributes, selectors, patterns in the text. A record of which way worked.",
            ],
            es: [
              "Entre fuentes: APIs oficiales, luego proveedores de scraping (Oxylabs, Bright Data). Dentro de una página: datos estructurados, atributos, selectores, patrones en el texto. Un registro de cuál funcionó.",
            ],
          },
        },
        {
          type: "p",
          text: {
            en: "With a fallback at each level, a broken scraper became a line in a log instead of an outage. That's the habit I'd carry to any project that depends on someone else's data.",
            es: "Con un respaldo en cada nivel, un scraper roto pasó a ser una línea en un registro y no una caída. Es el hábito que me llevaría a cualquier proyecto que dependa de datos de otros.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Showing matches as they arrive",
        es: "Coincidencias a medida que llegan",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "A full evaluation takes 12 to 15 seconds, and that's too long to wait in silence. So matches are sent in batches over Socket.IO as they're found, with a progress figure that rises. They're easier to wait for that way than a blank screen.",
            es: "Una evaluación completa tarda de 12 a 15 segundos, y eso es mucho para esperar en silencio. Por eso las coincidencias se envían por lotes por Socket.IO a medida que aparecen, con una cifra de avance que sube. Así se esperan mejor que una pantalla en blanco.",
          },
        },
        {
          type: "p",
          text: {
            en: "The backend keeps no state in memory, so it runs on many servers, and that made the live part trickier. I fixed live events that arrived twice, and I added a Redis-backed manager so events reach a user on whichever server they're connected to.",
            es: "El backend no guarda estado en memoria, así que corre en muchos servidores, y eso complicó la parte en vivo. Corregí eventos que llegaban dos veces y agregué un manager respaldado en Redis para que los eventos lleguen a la persona en el servidor al que esté conectada.",
          },
        },
      ],
    },
    {
      heading: { en: "One API for both apps", es: "Una API para las dos apps" },
      blocks: [
        {
          type: "p",
          text: {
            en: "One API serves both apps: quick questions go over HTTP, live results over Socket.IO. Products are stored with a lifetime that depends on their category, and Redis locks stop two servers from repeating the same expensive lookup. I'd say cache first whatever costs money.",
            es: "Una sola API atiende a las dos apps: las preguntas rápidas van por HTTP y los resultados en vivo por Socket.IO. Los productos se guardan con una vigencia según su categoría, y los locks en Redis evitan que dos servidores repitan la misma consulta cara. Yo guardaría primero en caché lo que cuesta dinero.",
          },
        },
        {
          type: "diagram",
          src: "/work/dupely/architecture",
          wide: { width: 940, height: 480 },
          tall: { width: 468, height: 700 },
          alt: {
            en: "Architecture of Dupely's backend: the browser extension and the mobile app talk to one API built with FastAPI and Socket.IO. The API uses Redis for cache and locks, PostgreSQL for users and products, and a vendor layer that falls back by priority between official APIs, where they exist, and scraping providers such as Oxylabs and Bright Data.",
            es: "Arquitectura del backend de Dupely: la extensión de navegador y la app móvil hablan con una sola API hecha con FastAPI y Socket.IO. La API usa Redis para caché y locks, PostgreSQL para usuarios y productos, y una capa de vendors que hace fallback por prioridad entre APIs oficiales, donde existen, y proveedores de scraping como Oxylabs y Bright Data.",
          },
          caption: {
            en: "How the pieces connect.",
            es: "Cómo se conectan las piezas.",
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
              name: "Python · FastAPI",
              why: {
                en: "The API, after the move from Flask.",
                es: "La API, después del paso desde Flask.",
              },
            },
            {
              name: "Socket.IO",
              why: {
                en: "Live results while an evaluation is still running.",
                es: "Resultados en vivo mientras una evaluación sigue corriendo.",
              },
            },
            {
              name: "PostgreSQL · SQLAlchemy · Alembic",
              why: {
                en: "Users, wishlists and products, with asynchronous access and migrations.",
                es: "Usuarios, listas de deseos y productos, con acceso asíncrono y migraciones.",
              },
            },
            {
              name: "Redis",
              why: {
                en: "The cache, the distributed locks and the live connections.",
                es: "La caché, los locks distribuidos y las conexiones en vivo.",
              },
            },
            {
              name: "Amazon Creators API · Keepa",
              why: {
                en: "Amazon's official product data and its price history.",
                es: "Los datos oficiales de producto de Amazon y su historial de precios.",
              },
            },
            {
              name: "Oxylabs · Bright Data",
              why: {
                en: "Reading marketplaces that offer no API for it.",
                es: "Leer marketplaces que no ofrecen una API para eso.",
              },
            },
            {
              name: "AWS ECS Fargate",
              why: {
                en: "Where it runs, in containers that scale with demand.",
                es: "Donde corre, en contenedores que escalan con la demanda.",
              },
            },
            {
              name: "pytest · uv · ruff",
              why: {
                en: "Tests, dependencies and code style, checked before each commit.",
                es: "Pruebas, dependencias y estilo de código, revisados antes de cada commit.",
              },
            },
          ],
        },
      ],
    },
  ],
}

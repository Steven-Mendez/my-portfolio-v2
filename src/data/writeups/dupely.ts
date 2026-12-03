import dpAppScreens from "@/assets/work/dupely/app-screens.jpg"
import type { Writeup } from "./types"

export const dupely: Writeup = {
  // A public product with private code. The screens are crops of its public
  // App Store listing, credited to its owners; the backend's architecture
  // is drawn in `design/client-work/`. No code and no internal figures.
  slug: "dupely",
  lead: {
    en: "Dupely is a shopping assistant. While you're looking at a product online, it finds you the same thing for less and tells you how close each match really is. From December 2025 to April 2026 I worked on its backend, the part of the product you don't see, through WERN.",
    es: "Dupely es un asistente de compras. Mientras ves un producto en internet, te busca lo mismo más barato y te dice qué tan parecida es de verdad cada opción. De diciembre de 2025 a abril de 2026 trabajé en su backend, la parte del producto que no se ve, a través de WERN.",
  },
  pageTitle: {
    en: "Dupely: the FastAPI backend of a shopping assistant",
    es: "Dupely: backend en FastAPI de un asistente de compras",
  },
  description: {
    en: "How I worked on the backend of Dupely, a shopping assistant that finds the same product for less, with FastAPI, live results over Socket.IO, product data from several marketplaces, PostgreSQL and Redis.",
    es: "Cómo trabajé en el backend de Dupely, un asistente de compras que encuentra el mismo producto más barato, con FastAPI, resultados en vivo por Socket.IO, datos de producto de varios marketplaces, PostgreSQL y Redis.",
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
            en: "Online, the same product is often sold under several names at very different prices, and you only ever see the listing you landed on. Dupely finds the others and gives each one a score, the DupeScore, so you can tell a real match from a lookalike.",
            es: "En internet, el mismo producto muchas veces se vende con varios nombres y a precios muy distintos, y tú solo ves la publicación a la que llegaste. Dupely busca las demás y le pone a cada una un puntaje, el DupeScore, para que puedas distinguir una coincidencia real de algo que solo se parece.",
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
            en: "Dupely is a browser extension and a mobile app, with a backend behind them that does the searching and the math. I joined as a contractor on a team of five, working on that backend. The product and the code belong to its owners, and the screens on this page come from its public App Store listing.",
            es: "Dupely es una extensión de navegador y una app móvil, con un backend detrás que hace las búsquedas y los cálculos. Entré como contratista a un equipo de cinco, del lado de ese backend. El producto y el código son de sus dueños, y las pantallas de esta página salen de su ficha pública en la App Store.",
          },
        },
        {
          type: "p",
          text: {
            en: 'The scoring already existed when I joined. I worked on everything it needs to do its job, which is the product data, the routes the apps call to ask for things, the database and the cache, a quick-access copy of data that\'s slow to fetch. Over four months I made 105 commits, the second most on the team, and the beta launched on the backend I built. The client gave us 5.0 stars on Upwork and wrote that "Steven and the team at WERN have been great to work with". These are some of the pieces I worked on.',
            es: 'Cuando entré, el puntaje ya existía. Yo trabajé en todo lo que necesita para hacer su trabajo, que son los datos de producto, las rutas a las que las apps piden las cosas, la base de datos y la caché, una copia a la mano de datos que tardan en conseguirse. En cuatro meses hice 105 commits, fui el segundo con más commits del equipo, y la beta salió con el backend que hice. El cliente nos dejó 5.0 estrellas en Upwork y escribió "Steven and the team at WERN have been great to work with", o sea, que trabajar con nosotros había sido excelente. Estas son algunas de las piezas en las que trabajé.',
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**Evaluating and searching over regular HTTP requests**, not only over the live connection, with end-to-end tests that check the whole path.",
              "**The wishlist**, which keeps the product exactly as it was when you saved it.",
              "**The move from Flask to FastAPI**, where I laid the groundwork for the migration and made database access asynchronous, so the server doesn't sit idle while it waits on the database.",
            ],
            es: [
              "**Evaluar y buscar con peticiones HTTP normales**, no solo por la conexión en vivo, con pruebas de punta a punta que revisan todo el recorrido.",
              "**La lista de deseos**, que guarda el producto tal como estaba cuando lo guardaste.",
              "**La migración de Flask a FastAPI**, donde puse la base y pasé el acceso a la base de datos a asíncrono, para que el servidor no se quede esperando de brazos cruzados mientras responde la base de datos.",
            ],
          },
        },
        {
          type: "custom",
          component: "TrustScreens",
          span: "column",
          caption: {
            en: "The Trust This Dupe block, under the score, is there to help the shopper decide whether to trust a match. Several of its figures come from fields I added to the API: units sold in a month, seller information and whether shoppers keep the item. Images from Dupely's App Store listing.",
            es: "El bloque Trust This Dupe, debajo del puntaje, está para ayudar a quien compra a decidir si confía en una coincidencia. Varios de sus datos salen de campos que agregué a la API: unidades vendidas en un mes, información del vendedor y si quienes compran se quedan con el artículo. Imágenes de la ficha de Dupely en la App Store.",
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
            en: "A match is only useful if the product data behind it is there, and not every marketplace offers an official API for it. Any source can also stop working on any given day. So I made sure each marketplace is read through more than one source. First the official APIs, and after them scraping providers, services that read the public store page the way a person would, only automatically. It's like having a list of phone numbers to call: if one doesn't answer, you try the next, and the rest of the backend never finds out which one picked up.",
            es: "Una coincidencia solo sirve si detrás están los datos del producto, y no todos los marketplaces tienen una API oficial para eso. Además, cualquier fuente puede dejar de funcionar cualquier día. Por eso me aseguré de que cada marketplace se leyera por más de una fuente. Primero las APIs oficiales, y después los proveedores de scraping, servicios que leen la página pública de la tienda como lo haría una persona, pero de forma automática. Es como tener una lista de números a los que llamar: si uno no contesta, llamas al siguiente, y el resto del backend ni se entera de quién contestó.",
          },
        },
        {
          type: "custom",
          component: "FallbackBand",
          span: "bleed",
          tone: "ink",
          caption: {
            en: "The chain works at two levels, between sources and inside a single page. It's a drawing of the idea, not a capture.",
            es: "La cadena funciona en dos niveles, entre fuentes y dentro de una misma página. Es un dibujo de la idea, no una captura.",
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
            en: "With a backup at each level, a broken scraper ends up as a line in the log instead of the whole service going down. For the shopper, that means the search keeps working.",
            es: "Con un respaldo en cada nivel, un scraper roto queda como una línea en el log y no como una caída de todo el servicio. Para quien compra, eso significa que la búsqueda sigue funcionando.",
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
            en: "A full evaluation takes 12 to 15 seconds, which is too long to stare at a blank screen, and a shopper who sees nothing might just leave. So instead of waiting until the end, matches go out in batches as they're found, along with a progress figure. That goes over Socket.IO, a live connection that stays open, more like a phone call than an exchange of letters.",
            es: "Una evaluación completa tarda de 12 a 15 segundos, demasiado para quedarse viendo una pantalla en blanco, y alguien que no ve nada puede simplemente irse. Por eso, en lugar de esperar al final, las coincidencias salen en lotes conforme aparecen, junto con una cifra de avance. Eso va por Socket.IO, una conexión en vivo que se queda abierta, más parecida a una llamada que a mandarse cartas.",
          },
        },
        {
          type: "p",
          text: {
            en: "The backend runs on several servers at once and none of them keeps anything in memory between requests, which makes the live part trickier. I fixed events that were arriving twice, and I added a manager backed by Redis, a very fast shared store, so each event reaches the user no matter which server they're connected to.",
            es: "El backend corre en varios servidores a la vez y ninguno guarda nada en memoria entre una petición y otra, lo que complica la parte en vivo. Corregí eventos que llegaban duplicados y agregué un manager sobre Redis, un almacén compartido muy rápido, para que cada evento le llegue al usuario sin importar a qué servidor esté conectado.",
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
            en: 'A single API serves both the extension and the app. Quick requests go over HTTP and live results over Socket.IO. Each product is kept in the cache for a time that depends on its category, and locks in Redis work like a "busy" sign, so two servers never run the same expensive lookup at once.',
            es: 'Una sola API atiende a la extensión y a la app. Lo rápido va por HTTP y los resultados en vivo, por Socket.IO. Cada producto se queda en la caché un tiempo que depende de su categoría, y unos locks en Redis funcionan como un letrero de "ocupado", para que dos servidores nunca hagan la misma consulta cara al mismo tiempo.',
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
                es: "La API, ya migrada desde Flask.",
              },
            },
            {
              name: "Socket.IO",
              why: {
                en: "Live results while an evaluation is still running.",
                es: "Resultados en vivo mientras la evaluación sigue corriendo.",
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
                es: "Para leer los marketplaces que no tienen API.",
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

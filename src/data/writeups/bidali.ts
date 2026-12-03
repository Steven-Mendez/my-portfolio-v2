import bdVideo from "@/assets/work/bidali/video.jpg"
import type { Writeup } from "./types"

export const bidali: Writeup = {
  // Under NDA: the page says what the product does and how it is put
  // together at a high level, with screens and a map. No code, no internal
  // rules, no security details. Cover: the public demo video. Figures: an
  // animated drawing of the order's journey through the three screens and the
  // architecture (two wide blocks, no bleed).
  mood: { opening: "ink" },
  slug: "bidali",
  lead: {
    en: "Bidali is a home delivery app for Nicaragua. I built it at WERN, the agency where I work, as one of its own products. A business posts an order, a courier nearby delivers it, and the customer follows it from their phone.",
    es: "Bidali es una app de entregas a domicilio para Nicaragua. La hice en WERN, la agencia donde trabajo, como un producto propio de la agencia. Un negocio publica un pedido, un repartidor que anda cerca lo lleva y el cliente lo sigue desde su teléfono.",
  },
  pageTitle: {
    en: "Bidali: Rust + SvelteKit Delivery App",
    es: "Bidali: app de entregas en Rust y SvelteKit",
  },
  description: {
    en: "How I built Bidali, WERN's internal delivery platform: a Rust API, one SvelteKit codebase for the web, iOS and Android, and Google Cloud. Architecture and lessons.",
    es: "Cómo construí Bidali, la plataforma de entregas interna de WERN: una API en Rust, una sola base SvelteKit para la web, iOS y Android, y Google Cloud. Arquitectura y lecciones.",
  },
  role: {
    en: "Full-stack engineer at WERN",
    es: "Ingeniero full stack en WERN",
  },
  cover: {
    image: bdVideo,
    youtube: "Mk-9ScKfzTc",
    duration: "5:18",
    alt: {
      en: "Bidali's video, an early build on the iPhone simulator: business, courier and customer, the whole journey of an order in Managua",
      es: "El video de Bidali, una versión temprana en el simulador de iPhone: negocio, repartidor y cliente, el recorrido completo de un pedido en Managua",
    },
  },
  published: "2026-10-27",
  updated: "2026-12",
  chapters: [
    {
      heading: {
        en: "Three people, one order",
        es: "Tres personas, un pedido",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The business, the courier and the customer all use the same app.",
            es: "El negocio, el repartidor y el cliente usan la misma app.",
          },
        },
        {
          type: "p",
          text: {
            en: "Couriers are out on the street, often with a weak signal. I designed the app around that from day one.",
            es: "El repartidor anda en la calle, muchas veces con mala señal. Diseñé la app pensando en eso desde el primer día.",
          },
        },
      ],
    },
    {
      heading: { en: "What I can show", es: "Lo que puedo mostrar" },
      blocks: [
        {
          type: "p",
          text: {
            en: "The code is under NDA: I can show the product and how it's put together, but not what runs inside. The video at the top is an early build that follows three orders from start to finish.",
            es: "El código está bajo NDA: puedo mostrar el producto y cómo está armado, pero no lo que corre por dentro. El video de arriba es una versión temprana y sigue tres pedidos de principio a fin.",
          },
        },
        {
          type: "custom",
          component: "OrderFlow",
          span: "wide",
          caption: {
            en: "One order, from publication to delivery. A drawing made from the app's interface, not a capture; names, addresses and amounts are sample data.",
            es: "Un pedido, de la publicación a la entrega. Es un dibujo hecho a partir de la interfaz, no una captura; los nombres, direcciones y montos son datos de ejemplo.",
          },
          text: {
            en: [
              "Publishes. The business confirms the order and slides to publish it.",
              "Appears nearby. Couriers nearby see it in their list, with pickup, drop-off and what to collect.",
              "Takes. A courier takes it. The business sees it assigned.",
              "Follows. The customer follows it from the browser with the order code and a phone number, no account.",
              "Delivers. At the door the courier attaches a photo and confirms the delivery.",
              "Delivered. The business sees it delivered; the customer sees it closed.",
            ],
            es: [
              "Publica. El negocio confirma el pedido y desliza para publicarlo.",
              "Aparece cerca. Los repartidores cercanos lo ven en su lista, con recogida, entrega y lo que hay que cobrar.",
              "Toma. Un repartidor lo toma. El negocio lo ve asignado.",
              "Sigue. El cliente lo sigue desde el navegador con el código del pedido y un teléfono, sin cuenta.",
              "Entrega. En la puerta el repartidor adjunta una foto y confirma la entrega.",
              "Entregado. El negocio lo ve entregado; el cliente lo ve cerrado.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "When the signal drops", es: "Cuando se va la señal" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Picking up, delivering and reporting a problem all work without internet: the app saves the action on the phone and sends it on its own when the signal comes back. The maps of Managua ship inside the app, so the screen is never blank.",
            es: "Recoger, entregar y reportar un problema funcionan sin internet: la app guarda la acción en el teléfono y la manda sola cuando vuelve la señal. Los mapas de Managua van dentro de la app, y la pantalla nunca queda en blanco.",
          },
        },
        {
          type: "p",
          text: {
            en: "With signal, the route comes from Mapbox and opens in Waze or Google Maps with one tap. Mapbox doesn't allow its routes to be stored. I read that in its terms before writing any code, which saved me a cache I'd have had to rip out.",
            es: "Con señal, la ruta viene de Mapbox y se abre en Waze o Google Maps con un toque. Mapbox no permite guardar sus rutas. Lo leí en sus términos antes de programar, y me ahorré un caché que después habría tenido que quitar.",
          },
        },
      ],
    },
    {
      heading: { en: "One API, one app", es: "Una API, una sola app" },
      blocks: [
        {
          type: "p",
          text: {
            en: "The API is a single Rust service, split by business area: simple to deploy and to test. The front end is written once: the same SvelteKit app runs in the browser and, through Tauri, on iOS and Android. Only location and notifications needed native code. Everything server-side runs on Google Cloud, declared in Terraform.",
            es: "La API es un solo servicio en Rust, dividido por áreas del negocio: fácil de desplegar y de probar. El front end se escribe una vez: la misma app en SvelteKit corre en el navegador y, con Tauri, en iOS y Android. Solo la ubicación y las notificaciones necesitaron código nativo. Todo lo que corre en un servidor está en Google Cloud, declarado en Terraform.",
          },
        },
        {
          type: "custom",
          component: "Architecture",
          span: "wide",
          tone: "ink",
          caption: {
            en: "How the pieces connect. The drawing names the services, not what runs inside them.",
            es: "Cómo se conectan las piezas. El dibujo nombra los servicios, no lo que corre dentro.",
          },
          text: {
            en: "Clients. Google Cloud. VM, Compute Engine. Caddy, API, PostgreSQL. Firebase, Cloud Storage. Mapbox, Bunny Storage.",
            es: "Clientes. Google Cloud. VM, Compute Engine. Caddy, API, PostgreSQL. Firebase, Cloud Storage. Mapbox, Bunny Storage.",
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
              name: "Rust · Axum",
              why: {
                en: "The API: one service, split by business area.",
                es: "La API: un solo servicio, dividido por áreas del negocio.",
              },
            },
            {
              name: "PostgreSQL · PostGIS",
              why: {
                en: "The data, with PostGIS to find what's nearby.",
                es: "Los datos, con PostGIS para saber qué queda cerca.",
              },
            },
            {
              name: "SvelteKit · Tauri",
              why: {
                en: "One app for the web and, through Tauri, for iOS and Android.",
                es: "Una sola app para la web y, con Tauri, para iOS y Android.",
              },
            },
            {
              name: "Google Cloud · Terraform",
              why: {
                en: "Everything that runs on a server, declared in code.",
                es: "Todo lo que corre en un servidor, declarado en código.",
              },
            },
            {
              name: "Firebase",
              why: { en: "Sign-in.", es: "El inicio de sesión." },
            },
            {
              name: "Mapbox",
              why: {
                en: "The maps and the routes.",
                es: "Los mapas y las rutas.",
              },
            },
            {
              name: "Bunny",
              why: { en: "The photos.", es: "Las fotos." },
            },
          ],
        },
      ],
    },
  ],
}

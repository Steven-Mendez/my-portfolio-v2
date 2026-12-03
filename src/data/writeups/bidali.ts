import bdVideo from "@/assets/work/bidali/video.jpg"
import type { Writeup } from "./types"

const lessons = {
  en: [
    "**Think about the worst signal first.** I decided early that the app had to work offline, and the rest of the system grew around that.",
    "**Read a provider's terms before writing code.** I found out early that Mapbox doesn't allow its routes to be saved, so I never built a cache I'd have had to rip out.",
    "**One codebase for three platforms works if the native part stays small.** Only location and notifications needed native code.",
  ],
  es: [
    "**Pensar primero en la peor señal.** Decidí temprano que la app tenía que funcionar sin internet, y el resto del sistema creció alrededor de eso.",
    "**Leer los términos de un proveedor antes de programar.** Supe temprano que Mapbox no permite guardar sus rutas, así que nunca armé un caché que después habría tenido que quitar.",
    "**Un solo código para tres plataformas funciona si la parte nativa es pequeña.** Solo la ubicación y las notificaciones necesitaron código nativo.",
  ],
}

export const bidali: Writeup = {
  // Under NDA: the page says what the product does and how it is put
  // together at a high level, with screens and a map. No code, no internal
  // rules, no security details. Cover: the public demo video. Figures: an
  // animated drawing of the order's journey through the three screens and the
  // architecture (two wide blocks, no bleed).
  mood: { opening: "ink" },
  slug: "bidali",
  lead: {
    en: "Bidali is an app for home deliveries in Nicaragua, an internal product I built at WERN, the agency where I work. Businesses publish their orders, nearby couriers pick them up and deliver them, and the customer follows along from their phone.",
    es: "Bidali es una app de entregas a domicilio para Nicaragua, un producto interno que hice en WERN, la agencia donde trabajo. Los negocios publican sus pedidos, los repartidores cercanos los recogen y los entregan, y el cliente los sigue desde su teléfono.",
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
            en: "Every delivery has three people in it: the business that sells, the courier who carries the order, and the customer who waits for it. Bidali puts all three in the same app.",
            es: "Cada entrega tiene tres personas: el negocio que vende, el repartidor que lleva el pedido y el cliente que lo espera. Bidali pone a los tres en la misma app.",
          },
        },
        {
          type: "p",
          text: {
            en: "Couriers are always moving and often have a weak signal. So from the first day I designed the app around that, instead of fixing it later.",
            es: "Los repartidores siempre andan en movimiento y muchas veces con poca señal. Por eso desde el primer día diseñé la app pensando en eso, en vez de arreglarlo después.",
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
            en: "I built Bidali as a full-stack engineer at WERN, where it's an internal product. The code is under NDA, so I can show you the product and how it fits together, but not what runs inside. The video at the top is an early build and follows three orders from start to finish.",
            es: "Construí Bidali como ingeniero full stack en WERN, donde es un producto interno. El código está bajo NDA, así que te puedo mostrar el producto y cómo encaja, pero no lo que corre por dentro. El video de arriba es una versión temprana y sigue tres pedidos de principio a fin.",
          },
        },
        {
          type: "custom",
          component: "OrderFlow",
          span: "wide",
          caption: {
            en: "One order from publication to delivery, redrawn from the app's interface: a drawing, not a capture. The map is a schematic; names, addresses and amounts are the demo's sample data.",
            es: "Un pedido desde que se publica hasta que se entrega, redibujado desde la interfaz de la app: un dibujo, no una captura. El mapa es un esquema; los nombres, direcciones y montos son los datos de ejemplo de la demostración.",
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
            en: "Picking up, delivering and reporting a problem all work without internet. The app saves the action on the phone and sends it by itself when the signal comes back. I also put the maps of Managua inside the app, so the screen is never blank.",
            es: "Recoger, entregar y reportar un problema funcionan sin internet. La app guarda la acción en el teléfono y la envía sola cuando vuelve la señal. También metí los mapas de Managua dentro de la app, para que la pantalla nunca quede en blanco.",
          },
        },
      ],
    },
    {
      heading: { en: "Routes I don't store", es: "Rutas que no guardo" },
      blocks: [
        {
          type: "p",
          text: {
            en: "When there is signal, the route comes from Mapbox and opens in Waze or Google Maps with one tap. Mapbox doesn't allow its routes to be saved, so I didn't build a cache for them.",
            es: "Cuando hay señal, la ruta sale de Mapbox y se abre en Waze o Google Maps con un toque. Mapbox no permite guardar sus rutas, así que no les armé un caché.",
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
            en: "I made the API a single Rust service, split by business area, which keeps it simple to deploy and to test. The front end is written once: the same SvelteKit app runs in the browser and, through Tauri, on iOS and Android, with small native plugins only for location and notifications. Everything that runs on a server lives in Google Cloud, declared in Terraform.",
            es: "Hice la API como un solo servicio en Rust, dividido por áreas del negocio, simple de desplegar y de probar. El front end se escribe una vez: la misma app en SvelteKit corre en el navegador y, a través de Tauri, en iOS y Android, con plugins nativos pequeños solo para la ubicación y las notificaciones. Todo lo que corre en un servidor vive en Google Cloud, declarado en Terraform.",
          },
        },
        {
          type: "custom",
          component: "Architecture",
          span: "wide",
          tone: "ink",
          caption: {
            en: "How the pieces connect. A drawing, not a capture: it names the services and nothing of what runs inside them.",
            es: "Cómo se conectan las piezas. Un dibujo, no una captura: nombra los servicios y nada de lo que corre dentro.",
          },
          text: {
            en: "Clients. Google Cloud. VM, Compute Engine. Caddy, API, PostgreSQL. Firebase, Cloud Storage. Mapbox, Bunny Storage.",
            es: "Clientes. Google Cloud. VM, Compute Engine. Caddy, API, PostgreSQL. Firebase, Cloud Storage. Mapbox, Bunny Storage.",
          },
        },
      ],
    },
    {
      heading: { en: "Three things I'd keep", es: "Tres cosas que me quedo" },
      blocks: [{ type: "list", items: lessons }],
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
                en: "The data, with PostGIS for what is nearby.",
                es: "Los datos, con PostGIS para lo que está cerca.",
              },
            },
            {
              name: "SvelteKit · Tauri",
              why: {
                en: "One app for the web and, through Tauri, for iOS and Android.",
                es: "Una sola app para la web y, a través de Tauri, para iOS y Android.",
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
              why: { en: "Sign-in.", es: "El acceso." },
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

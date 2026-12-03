import bdVideo from "@/assets/work/bidali/video.jpg"
import type { Writeup } from "./types"

const lessons = {
  en: [
    "**Design for the worst signal first.** Deciding early that the app works offline shaped the rest of the system.",
    "**Read a provider's terms before writing code.** Knowing early that Mapbox does not allow its routes to be saved avoided a cache that would have had to go.",
    "**One codebase for three platforms works if the native part stays small.** Only location and notifications needed native code.",
  ],
  es: [
    "**Diseñar primero para la peor señal.** Decidir temprano que la app funcione sin internet le dio forma al resto del sistema.",
    "**Leer los términos de un proveedor antes de programar.** Saber temprano que Mapbox no permite guardar sus rutas evitó un caché que habría tenido que salir.",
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
    en: "Bidali is an app for home deliveries in Nicaragua, an internal product I built at WERN, the agency where I work. Businesses publish their orders, nearby couriers take and deliver them, and the customer follows the order from their phone.",
    es: "Bidali es una app de entregas a domicilio para Nicaragua, un producto interno que hice en WERN, la agencia donde trabajo. Los negocios publican sus pedidos, los repartidores cercanos los toman y los entregan, y el cliente sigue su pedido desde el teléfono.",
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
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "A delivery is three people: the business that sells, the courier who carries the order and the customer who waits for it.",
            es: "Una entrega son tres personas: el negocio que vende, el repartidor que lleva el pedido y el cliente que lo espera.",
          },
        },
        {
          type: "p",
          text: {
            en: "Couriers work on the move, often with a weak signal, so the app had to be designed for that from the start.",
            es: "Los repartidores trabajan en movimiento y muchas veces con poca señal, así que la app se tuvo que pensar para eso desde el inicio.",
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
            en: "Bidali brings the three together. I built it as a full-stack engineer at WERN, where it's an internal product. The code is under NDA, so here I can show the product and how it fits together, but not what runs inside. The video at the top is an early build, and it shows the whole journey of three orders.",
            es: "Bidali junta a los tres. Lo construí como ingeniero full stack en WERN, donde es un producto interno. El código está bajo NDA, así que aquí puedo mostrar el producto y cómo encaja, pero no lo que corre por dentro. El video de arriba es una versión temprana y muestra el recorrido completo de tres pedidos.",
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
      heading: { en: "The hard part", es: "Lo difícil" },
      blocks: [
        {
          type: "p",
          text: {
            en: "**Without signal.** Picking up, delivering and reporting a problem work without internet. The app saves the action on the phone and sends it on its own when the signal returns. The maps of Managua travel inside the app, so the screen is never blank.",
            es: "**Sin señal.** Recoger, entregar y reportar un problema funcionan sin internet. La app guarda la acción en el teléfono y la envía sola cuando vuelve la señal. Los mapas de Managua viajan dentro de la app, así que la pantalla nunca queda en blanco.",
          },
        },
        {
          type: "p",
          text: {
            en: "**With signal.** The route comes from Mapbox and opens in Waze or Google Maps with one tap. Mapbox does not allow its routes to be saved, so I didn't build a cache for them.",
            es: "**Con señal.** La ruta sale de Mapbox y se abre en Waze o Google Maps con un toque. Mapbox no permite guardar sus rutas, así que no construí un caché para ellas.",
          },
        },
        {
          type: "p",
          text: {
            en: "**Why Rust and one shared app.** I made the API a single Rust service split by business area, which keeps it simple to deploy and to test. The front end is written once, with small native plugins only for location and notifications.",
            es: "**Por qué Rust y una sola app.** Hice la API como un solo servicio en Rust, dividido por áreas del negocio, simple de desplegar y de probar. El front end se escribe una vez, con plugins nativos pequeños solo para la ubicación y las notificaciones.",
          },
        },
      ],
    },
    {
      heading: { en: "Architecture", es: "Arquitectura" },
      blocks: [
        {
          type: "p",
          text: {
            en: "One API and one front end for three platforms. The same SvelteKit app runs in the browser and, through Tauri, on iOS and Android. Everything that runs on a server lives in Google Cloud, declared in Terraform.",
            es: "Una API y un front end para tres plataformas. La misma app en SvelteKit corre en el navegador y, a través de Tauri, en iOS y Android. Todo lo que corre en un servidor vive en Google Cloud, declarado en Terraform.",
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
      heading: { en: "What I learned", es: "Lo que aprendí" },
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

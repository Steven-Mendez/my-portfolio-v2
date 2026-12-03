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
    en: "In Nicaragua the postal service falls short, and we saw an opportunity there. Bidali is the home delivery app I built at WERN, a software development agency, as one of its own products to go after that market. The idea is simple. A business posts an order, a courier who's nearby picks it up and delivers it, and the customer follows it from their phone.",
    es: "En Nicaragua el servicio de correo es deficiente, y ahí vimos una oportunidad. Bidali es la app de entregas a domicilio que hice en WERN, una agencia de desarrollo de software, como uno de sus productos propios para entrar a ese mercado. La idea es sencilla. Un negocio publica un pedido, un repartidor que anda cerca lo recoge y lo lleva, y el cliente lo sigue desde su teléfono.",
  },
  pageTitle: {
    en: "Bidali: a delivery app in Rust and SvelteKit",
    es: "Bidali: app de entregas en Rust y SvelteKit",
  },
  description: {
    en: "How I built Bidali, WERN's internal delivery platform, with a Rust API, one SvelteKit codebase for the web, iOS and Android, and Google Cloud. The architecture and what I learned.",
    es: "Cómo hice Bidali, la plataforma de entregas interna de WERN, con una API en Rust, una sola base en SvelteKit para la web, iOS y Android, y Google Cloud. La arquitectura y lo que aprendí.",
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
            en: "We planned it so it could be sold to businesses (B2B) or offered straight to customers (B2C). Either way, it opens a new way to earn money, both for the people who deliver as couriers and for WERN as the one offering the service, and that helps the country's economy too. Three different people take part in every order, the business, the courier and the customer, and all three use the same app. Each one just sees the screens that matter to them. I wanted the customer to have as little friction as possible, so they don't need an account at all. They follow the order from the browser with the order code and their phone number.",
            es: "Lo planeamos para venderlo a negocios (B2B) o directamente a los clientes (B2C). De cualquier forma, abre una nueva manera de ganar dinero, tanto para las personas que hacen entregas como repartidores como para WERN, que ofrece el servicio, y eso también ayuda a la economía del país. En cada pedido participan tres personas distintas, el negocio, el repartidor y el cliente, y las tres usan la misma app. Cada una solo ve las pantallas que le tocan. Quería que al cliente le costara lo menos posible, así que no necesita cuenta. Sigue el pedido desde el navegador con el código del pedido y su número de teléfono.",
          },
        },
        {
          type: "p",
          text: {
            en: "The courier is the one I thought about most. They spend their time out on the street, often with a weak signal, and the app can't just freeze when the connection drops. So I designed it around that from day one.",
            es: "En quien más pensé fue en el repartidor. Anda en la calle, muchas veces con mala señal, y la app no se puede quedar pegada cuando se cae la conexión. Por eso la diseñé pensando en eso desde el primer día.",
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
            en: "The code is under NDA, a confidentiality agreement, so I can show you the product and how it's put together, but not the code itself. The video at the top is an early build that follows three orders from start to finish, and the drawing below walks through one of them step by step.",
            es: "El código está bajo NDA, un acuerdo de confidencialidad, así que puedo enseñarte el producto y cómo está armado, pero no el código en sí. El video de arriba es una versión temprana que sigue tres pedidos de principio a fin, y el dibujo de abajo recorre uno de ellos paso a paso.",
          },
        },
        {
          type: "custom",
          component: "OrderFlow",
          span: "wide",
          caption: {
            en: "One order, from the moment it's published until it's delivered. It's a drawing based on the app's interface, not a capture, and the names, addresses and amounts are sample data.",
            es: "Un pedido, desde que se publica hasta que se entrega. Es un dibujo hecho a partir de la interfaz de la app, no una captura, y los nombres, direcciones y montos son datos de ejemplo.",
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
            en: "Picking up an order, delivering it and reporting a problem all work without internet. It works like a message you write with no signal. The app saves the action on the phone and sends it by itself as soon as the signal comes back, and the courier doesn't have to do anything. The maps of Managua also come inside the app, so the map is never a blank screen.",
            es: "Recoger un pedido, entregarlo y reportar un problema funcionan sin internet. Funciona como un mensaje que escribes sin señal. La app guarda la acción en el teléfono y la manda sola en cuanto vuelve la señal, sin que el repartidor tenga que hacer nada. Los mapas de Managua también vienen dentro de la app, así que el mapa nunca se queda en blanco.",
          },
        },
        {
          type: "p",
          text: {
            en: "When there's signal, the route comes from Mapbox and opens in Waze or Google Maps with one tap. Here I learned that Mapbox doesn't allow its routes to be stored. I read that in its terms before writing any code, and it saved me from building a cache, a saved copy of the routes, that I'd have had to rip out later.",
            es: "Cuando hay señal, la ruta viene de Mapbox y se abre en Waze o Google Maps con un toque. Aquí aprendí que Mapbox no permite guardar sus rutas. Lo leí en sus términos antes de ponerme a programar, y eso me ahorró hacer un caché, una copia guardada de las rutas, que después habría tenido que quitar.",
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
            en: "Behind the app there's an API, the server the app talks to. I wrote it as a single Rust service, organized by business area, which keeps it simple to deploy and to test. For the part people see, I decided to write the app only once instead of building and maintaining three separate apps. The same SvelteKit app runs in the browser and, wrapped with Tauri, as an app on iOS and Android, and only location and notifications needed code specific to each phone. Everything on the server side runs on Google Cloud, and I declared it in Terraform, which means the servers are described in code, like a recipe I can use to rebuild them.",
            es: "Detrás de la app hay una API, el servidor con el que habla la app. La hice como un solo servicio en Rust, ordenado por áreas del negocio, y así es fácil de desplegar y de probar. La parte que ve la gente decidí escribirla una sola vez, en lugar de hacer y mantener tres apps por separado. La misma app en SvelteKit corre en el navegador y, envuelta con Tauri, como app en iOS y Android, y solo la ubicación y las notificaciones necesitaron código propio de cada teléfono. Todo lo del lado del servidor corre en Google Cloud, y lo declaré en Terraform, o sea que los servidores están descritos en código, como una receta con la que los puedo volver a armar.",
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
                en: "The API, a single service split by business area.",
                es: "La API, un solo servicio dividido por áreas del negocio.",
              },
            },
            {
              name: "PostgreSQL · PostGIS",
              why: {
                en: "The data, with PostGIS to find what's nearby on the map.",
                es: "Los datos, con PostGIS para saber qué queda cerca en el mapa.",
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

import cover from "@/assets/work/sushi-matsuri/cover.jpg"
import phones from "@/assets/work/sushi-matsuri/phones.jpg"
import type { Writeup } from "./types"

export const sushiMatsuri: Writeup = {
  slug: "sushi-matsuri",
  lead: {
    en: "Sushi Matsuri 2026 is a landing page for a sushi festival that doesn't exist. It began as a poster assignment for my Japanese class. Daiara Flores designed it, and I built all of its front end, which meant making a phone-sized page sell a party and still look like she drew it.",
    es: "Sushi Matsuri 2026 es la página de un festival de sushi que no existe. Nació de una tarea de afiche para mi clase de japonés. Daiara Flores la diseñó y yo construí todo su front end, que era lograr que una página del tamaño de un teléfono vendiera una fiesta y aun así se viera como ella la dibujó.",
  },
  pageTitle: {
    en: "Sushi Matsuri 2026: a bilingual landing page, designed by Daiara Flores",
    es: "Sushi Matsuri 2026: una página bilingüe, diseñada por Daiara Flores",
  },
  description: {
    en: "How I built the front end of Sushi Matsuri 2026, a landing page in Japanese and Spanish designed by UX/UI designer Daiara Flores: Astro, Tailwind CSS and a sushi train that moves by itself.",
    es: "Cómo construí el front end de Sushi Matsuri 2026, una página en japonés y español diseñada por la diseñadora UX/UI Daiara Flores: Astro, Tailwind CSS y un tren de sushi que avanza solo.",
  },
  // The home page's tile picture: a real capture of the live site on a desktop.
  cover: {
    image: cover,
    alt: {
      en: "Capture of the live site, in Japanese: the desktop page, with the title 寿司祭り over a plate of sushi rolls",
      es: "Captura del sitio en vivo, en japonés: la página de escritorio, con el título 寿司祭り sobre una bandeja de rolls de sushi",
    },
  },
  mood: { opening: "ink" },
  role: {
    en: "Front-end developer · UX/UI design by Daiara Flores",
    es: "Desarrollador front end · diseño UX/UI de Daiara Flores",
  },
  published: "2026-12-02",
  updated: "2026-12",
  chapters: [
    {
      heading: {
        en: "A festival that isn't real",
        es: "Un festival que no existe",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "This started as homework for my Japanese class: invent a festival and make a poster for it. We took it further and made the posters and a whole website. So the festival is made up, and the repository's README says so. The site is in Japanese at the root and in Spanish under /es/.",
            es: "Esto empezó como una tarea de mi clase de japonés: inventar un festival y hacerle un afiche. Lo llevamos más allá e hicimos los afiches y también la web. Por eso el festival es inventado, y el README del repositorio lo dice. El sitio está en japonés en la raíz y en español bajo /es/.",
          },
        },
        {
          type: "p",
          text: {
            en: "It's my own project, and I made it with **Daiara Flores**, a UX/UI designer. She did the design: the layout, the look and the mockups. I did the front end. My job was to turn her mockups into a real site without changing what she drew.",
            es: "Es un proyecto propio, y lo hice con **Daiara Flores**, diseñadora UX/UI. Ella hizo el diseño: la composición, el aspecto y las maquetas. Yo hice el front end. Mi trabajo fue convertir sus maquetas en un sitio real sin cambiar lo que dibujó.",
          },
        },
      ],
    },
    {
      heading: {
        en: "One unit from the mockup",
        es: "Una unidad de la maqueta",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Daiara's mockups come at two sizes: 390 px wide for phones and 1240 px for desktop. I didn't want to convert every measure by hand, and I didn't want the site to drift away from her design.",
            es: "Las maquetas de Daiara vienen en dos tamaños: 390 px de ancho para teléfono y 1240 px para escritorio. No quería convertir cada medida a mano, y tampoco quería que el sitio se alejara de su diseño.",
          },
        },
        {
          type: "p",
          text: {
            en: "So I measure the whole site in a single unit: **1u is 1px of the mockup**, and it scales with the screen. Every Tailwind number, like `w-10` or `mt-24`, means design pixels, so a value I read off her file goes straight into the code. Both of us now talk in the same numbers.",
            es: "Así que mido todo el sitio con una sola unidad: **1u es 1px de la maqueta**, y escala con la pantalla. Cada número de Tailwind, como `w-10` o `mt-24`, son píxeles del diseño, de modo que un valor que leo en su archivo pasa directo al código. Los dos hablamos con los mismos números.",
          },
        },
        {
          type: "p",
          text: {
            en: "The edges took more care. Past about 416 px the unit grows more slowly, so a tablet gains room instead of just zooming in. On desktop, each full-screen section knows its height in the mockup and shrinks its unit until it fits the window.",
            es: "Los bordes pidieron más cuidado. Pasados unos 416 px la unidad crece más despacio, así que una tableta gana espacio en vez de solo agrandarse. En escritorio, cada sección de pantalla completa conoce su alto en la maqueta y encoge su unidad hasta caber en la ventana.",
          },
        },
      ],
    },
    {
      heading: {
        en: "A sushi train and a poster",
        es: "Un tren de sushi y un afiche",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The page is one long scroll: a hero, the festival's story, a menu, a gallery and a reservation section. A few pieces move. The menu is a sushi train. Five dishes, with their price in yen, ride past like a conveyor belt; the belt slows to a stop when you hover, and you can drag it with inertia.",
            es: "La página es un solo scroll largo: una portada, la historia del festival, un menú, una galería y una sección de reservas. Algunas piezas se mueven. El menú es un tren de sushi. Cinco platos, con su precio en yenes, pasan como en una cinta; la cinta se frena hasta detenerse al pasar el cursor y se puede arrastrar con inercia.",
          },
        },
        {
          type: "figure",
          image: phones,
          alt: {
            en: "Three phone screens of the live site: the sushi train with its first two dishes and prices, the poster and the reservation form, and the photo gallery",
            es: "Tres pantallas de teléfono del sitio en vivo: el tren de sushi con sus dos primeros platos y precios, el afiche y el formulario de reserva, y la galería de fotos",
          },
          caption: {
            en: "Real captures of the live site on a phone, signed out. The design is Daiara Flores's; the code is mine.",
            es: "Capturas reales del sitio en vivo en un teléfono, sin iniciar sesión. El diseño es de Daiara Flores; el código es mío.",
          },
        },
        {
          type: "p",
          text: {
            en: "Next to the reservation form there's a poster carousel, and on a phone, tapping the poster opens it full screen. The form itself is only simulated: the event is fictional, so nothing is sent anywhere. Sections also rise into place as you scroll, but only when JavaScript runs and the visitor allows motion.",
            es: "Junto al formulario de reserva hay un carrusel de afiches, y en un teléfono, tocar el afiche lo abre a pantalla completa. El formulario es solo una simulación: el evento es ficticio, así que no se envía nada a ningún lado. Las secciones también suben a su lugar al hacer scroll, pero solo si corre JavaScript y la persona permite el movimiento.",
          },
        },
        {
          type: "p",
          text: {
            en: "I built the plain version first. Without JavaScript the sushi train still moves with CSS, and the scroll reveals leave everything visible.",
            es: "Construí primero la versión simple. Sin JavaScript el tren de sushi igual avanza con CSS, y las apariciones al hacer scroll dejan todo visible.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Japanese first, and light",
        es: "Japonés primero, y liviano",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Underneath it's static Astro pages: `/` in Japanese and `/es/` in Spanish, built from the same components. The menu, gallery and posters are data files with a name per language. The language choice happens on the server. A Vercel redirect sends visitors with Spanish in their browser, or a saved choice, to `/es/`, and no script runs for it.",
            es: "Por debajo son páginas estáticas en Astro: `/` en japonés y `/es/` en español, hechas con los mismos componentes. El menú, la galería y los afiches son archivos de datos con un nombre por idioma. El idioma se resuelve en el servidor. Una redirección de Vercel lleva a `/es/` a quien tiene español en su navegador, o una elección guardada, y no corre ningún script.",
          },
        },
        {
          type: "p",
          text: {
            en: "The fonts were the heavy part. Each full Japanese font weighs about 600 KB, and the site only needs the characters it shows. So a script cuts three of them down to those characters, on every build. Images go through `astro:assets`.",
            es: "Las fuentes eran lo pesado. Cada fuente japonesa completa pesa unos 600 KB, y el sitio solo necesita los caracteres que muestra. Así que un script recorta tres de ellas a esos caracteres, en cada build. Las imágenes pasan por `astro:assets`.",
          },
        },
        {
          type: "p",
          text: {
            en: "For search and sharing I added `hreflang`, a sitemap, the event's structured data and a share image per language, which a script captures from the hero. Every push to `main` deploys to Vercel. Commits follow Conventional Commits, and a pre-commit hook runs the format and type checks.",
            es: "Para buscadores y para compartir agregué `hreflang`, un sitemap, los datos estructurados del evento y una imagen para compartir por idioma, que un script captura de la portada. Cada push a `main` despliega en Vercel. Los commits siguen Conventional Commits, y un hook de pre-commit corre las revisiones de formato y de tipos.",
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
              name: "Astro · TypeScript",
              why: {
                en: "Static pages in two languages, from shared components.",
                es: "Páginas estáticas en dos idiomas, desde componentes compartidos.",
              },
            },
            {
              name: "Tailwind CSS",
              why: {
                en: "Styling in the mockup's own unit.",
                es: "Estilos en la unidad propia de la maqueta.",
              },
            },
            {
              name: "Vercel",
              why: {
                en: "Hosting, with the language redirect.",
                es: "Hosting, con la redirección de idioma.",
              },
            },
            {
              name: "pnpm · Prettier · Husky · Commitlint",
              why: {
                en: "Packages, formatting and the commit hooks.",
                es: "Paquetes, formato y los hooks de commit.",
              },
            },
          ],
        },
      ],
    },
  ],
}

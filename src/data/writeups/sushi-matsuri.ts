import cover from "@/assets/work/sushi-matsuri/cover.jpg"
import phones from "@/assets/work/sushi-matsuri/phones.jpg"
import type { Writeup } from "./types"

export const sushiMatsuri: Writeup = {
  slug: "sushi-matsuri",
  lead: {
    en: "A festival site has to sell a party to someone holding a phone, and it still has to look like the designer drew it. Sushi Matsuri 2026 is a landing page for a fictional sushi festival: Daiara Flores designed it and I built all of its front end.",
    es: "Un sitio de festival tiene que vender una fiesta a alguien con un teléfono en la mano, y aun así verse como lo dibujó la diseñadora. Sushi Matsuri 2026 es la página de un festival de sushi ficticio: Daiara Flores la diseñó y yo construí todo su front end.",
  },
  pageTitle: {
    en: "Sushi Matsuri 2026: a bilingual landing page, designed by Daiara Flores",
    es: "Sushi Matsuri 2026: una página bilingüe, diseñada por Daiara Flores",
  },
  description: {
    en: "How I built the front end of Sushi Matsuri 2026, a landing page in Japanese and Spanish designed by UX/UI designer Daiara Flores: Astro, Tailwind CSS and a sushi train that moves by itself.",
    es: "Cómo construí el front end de Sushi Matsuri 2026, una página en japonés y español diseñada por la diseñadora UX/UI Daiara Flores: Astro, Tailwind CSS y un tren de sushi que avanza solo.",
  },
  // The home page's tile picture: real captures of the live site (desktop and phone).
  cover: {
    image: cover,
    alt: {
      en: "Captures of the live site, in Japanese: a phone screen in front of the desktop page, with the title 寿司祭り over a plate of sushi rolls",
      es: "Capturas del sitio en vivo, en japonés: una pantalla de teléfono delante de la página de escritorio, con el título 寿司祭り sobre una bandeja de rolls de sushi",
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
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Sushi Matsuri 2026 is a landing page for a sushi festival that does not exist. The repository says so in its README. The site is in Japanese at the root and in Spanish under /es/.",
            es: "Sushi Matsuri 2026 es la página de un festival de sushi que no existe. Lo dice el README del repositorio. El sitio está en japonés en la raíz y en español bajo /es/.",
          },
        },
        {
          type: "p",
          text: {
            en: "It is my own project, made with **Daiara Flores**, a UX/UI designer. She did the design: the layout, the look and the mockups. I did the front end. My job was to turn her mockups into a real site without changing what she drew.",
            es: "Es un proyecto propio, hecho con **Daiara Flores**, diseñadora UX/UI. Ella hizo el diseño: la composición, el aspecto y las maquetas. Yo hice el front end. Mi trabajo fue convertir sus maquetas en un sitio real sin cambiar lo que dibujó.",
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
            en: "A single long page: a hero, the festival's story, a menu, a gallery and a reservation section. A few pieces move:",
            es: "Una sola página larga: una portada, la historia del festival, un menú, una galería y una sección de reservas. Algunas piezas se mueven:",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The menu is a sushi train.** Five dishes, with their price in yen, ride past like a conveyor belt. It slows to a stop when you hover and you can drag it with inertia.",
              "**The reservation has a poster carousel** beside the form. On a phone, tapping the poster opens it full screen.",
              "**The form is only simulated.** The event is fictional, so nothing is sent anywhere.",
              "**Sections rise into place as you scroll,** only when JavaScript runs and the visitor allows motion.",
            ],
            es: [
              "**El menú es un tren de sushi.** Cinco platos, con su precio en yenes, pasan como en una cinta. Se frena hasta detenerse al pasar el cursor y se puede arrastrar con inercia.",
              "**La reserva tiene un carrusel de afiches** junto al formulario. En un teléfono, tocar el afiche lo abre a pantalla completa.",
              "**El formulario es solo una simulación.** El evento es ficticio, así que no se envía nada a ningún lado.",
              "**Las secciones suben a su lugar al hacer scroll,** solo si corre JavaScript y la persona permite el movimiento.",
            ],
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
      ],
    },
    {
      heading: { en: "The hard part", es: "Lo difícil" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Daiara's mockups come at two sizes: 390 px wide for phones and 1240 px for desktop. I did not want to convert every measure by hand, and I did not want the site to drift from the design.",
            es: "Las maquetas de Daiara vienen en dos tamaños: 390 px de ancho para teléfono y 1240 px para escritorio. No quería convertir cada medida a mano, ni que el sitio se alejara del diseño.",
          },
        },
        {
          type: "p",
          text: {
            en: "So the whole site is measured in one unit: **1u is 1px of the mockup**, and it scales with the screen. Every Tailwind number, like `w-10` or `mt-24`, means design pixels. A value read off the design file goes straight into the code.",
            es: "Así que todo el sitio se mide con una sola unidad: **1u es 1px de la maqueta**, y escala con la pantalla. Cada número de Tailwind, como `w-10` o `mt-24`, son píxeles del diseño. Un valor leído del archivo de diseño pasa directo al código.",
          },
        },
        {
          type: "p",
          text: {
            en: "Then the edges. Past about 416 px the unit grows more slowly, so a tablet gains room instead of just zooming in. On desktop, each full-screen section knows its height in the mockup and shrinks its unit until it fits the window.",
            es: "Después, los bordes. Pasados unos 416 px la unidad crece más despacio, así que una tableta gana espacio en vez de solo agrandarse. En escritorio, cada sección de pantalla completa conoce su alto en la maqueta y encoge su unidad hasta caber en la ventana.",
          },
        },
      ],
    },
    {
      heading: { en: "Architecture", es: "Arquitectura" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "**Static pages in Astro:** `/` in Japanese and `/es/` in Spanish, from the same components. The menu, gallery and posters are data files with a name per language.",
              "**Language on the server:** a Vercel redirect sends visitors with Spanish in their browser, or a saved choice, to `/es/`. No script runs for it.",
              "**Light assets:** images go through `astro:assets`, and a script cuts three Japanese fonts down to the characters the site uses. It runs on every build.",
              "**Found and shared:** `hreflang`, a sitemap, the event's structured data and a share image per language, captured from the hero by a script.",
              "**Deploy:** every push to `main` deploys to Vercel. Commits follow Conventional Commits, and a pre-commit hook runs the format and type checks.",
            ],
            es: [
              "**Páginas estáticas en Astro:** `/` en japonés y `/es/` en español, con los mismos componentes. El menú, la galería y los afiches son archivos de datos con un nombre por idioma.",
              "**El idioma, en el servidor:** una redirección de Vercel lleva a `/es/` a quien tiene español en su navegador, o una elección guardada. No corre ningún script.",
              "**Recursos livianos:** las imágenes pasan por `astro:assets`, y un script recorta tres fuentes japonesas a los caracteres que usa el sitio. Corre en cada build.",
              "**Encontrable y compartible:** `hreflang`, un sitemap, los datos estructurados del evento y una imagen para compartir por idioma, capturada de la portada con un script.",
              "**Despliegue:** cada push a `main` despliega en Vercel. Los commits siguen Conventional Commits, y un hook de pre-commit corre las revisiones de formato y de tipos.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "What I learned", es: "Lo que aprendí" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "**Measure in the designer's unit.** One unit tied to the mockup kept the code and the design speaking the same numbers.",
              "**Cut what is big and known.** The full fonts weigh about 600 KB each; the site only needs the characters it shows.",
              "**Build the plain version first.** Without JavaScript the sushi train still moves with CSS, and the scroll reveals leave everything visible.",
            ],
            es: [
              "**Mide en la unidad de la diseñadora.** Una unidad atada a la maqueta hizo que el código y el diseño hablaran con los mismos números.",
              "**Recorta lo grande y conocido.** Las fuentes completas pesan unos 600 KB cada una; el sitio solo necesita los caracteres que muestra.",
              "**Construye primero la versión simple.** Sin JavaScript el tren de sushi igual avanza con CSS, y las apariciones al hacer scroll dejan todo visible.",
            ],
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

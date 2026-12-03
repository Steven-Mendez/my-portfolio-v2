import cover from "@/assets/work/sushi-matsuri/cover.jpg"
import phones from "@/assets/work/sushi-matsuri/phones.jpg"
import type { Writeup } from "./types"

export const sushiMatsuri: Writeup = {
  slug: "sushi-matsuri",
  lead: {
    en: "In my Japanese class we got an assignment: make up a festival and design a poster for it. We took it further and ended up with the posters and a website too. Daiara Flores designed it and I coded it.",
    es: "En mi clase de japonés nos dejaron una tarea: inventar un festival y hacerle un afiche. Lo llevamos más allá y terminamos haciendo los afiches y también la web. Daiara Flores la diseñó y yo la programé.",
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
            en: "The festival is made up, and the repository's README says so. The site is in Japanese at the root and in Spanish under /es/.",
            es: "El festival es inventado, y el README del repositorio lo aclara. El sitio está en japonés en la raíz y en español en /es/.",
          },
        },
        {
          type: "p",
          text: {
            en: "I made it with **Daiara Flores**, a UX/UI designer. She did the design: the layout, the look and the mockups. I did the front end: turning her mockups into a real site without changing what she drew.",
            es: "Lo hice con **Daiara Flores**, diseñadora UX/UI. Ella hizo el diseño: la composición, el estilo y las maquetas. Yo, el front end: convertir sus maquetas en un sitio real sin cambiar lo que dibujó.",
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
            en: "Daiara's mockups come in two widths: 390 px for phones and 1240 px for desktop. I didn't want to convert every measurement by hand, or for the site to drift from her design.",
            es: "Las maquetas de Daiara vienen en dos anchos: 390 px para teléfono y 1240 px para escritorio. No quería convertir cada medida a mano, ni que el sitio se fuera alejando de su diseño.",
          },
        },
        {
          type: "p",
          text: {
            en: "So the whole site is measured in one unit: **1u is 1px of the mockup**, and it scales with the screen. Every Tailwind number, like `w-10` or `mt-24`, means design pixels: a value I read off her file goes straight into the code, and we both talk in the same numbers.",
            es: "Por eso todo el sitio se mide con una sola unidad: **1u es 1px de la maqueta**, y escala con la pantalla. Cada número de Tailwind, como `w-10` o `mt-24`, son píxeles del diseño: el valor que leo en su archivo pasa directo al código, y los dos hablamos con los mismos números.",
          },
        },
        {
          type: "p",
          text: {
            en: "The extremes took more care. Past about 416 px the unit grows more slowly, so a tablet gains room instead of just zooming in. On desktop, each full-screen section knows its height in the mockup and shrinks its unit until it fits the window.",
            es: "Los extremos pidieron más cuidado. Pasados unos 416 px la unidad crece más despacio, para que una tableta gane espacio en vez de solo agrandarse. En escritorio, cada sección de pantalla completa sabe cuánto mide en la maqueta y encoge su unidad hasta caber en la ventana.",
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
            en: "The page is one long scroll: a hero, the festival's story, a menu, a gallery and reservations. The menu is a sushi train: five dishes, priced in yen, ride past like a conveyor belt. It slows to a stop when you hover, and you can drag it with inertia.",
            es: "La página es un solo scroll: portada, la historia del festival, menú, galería y reservas. El menú es un tren de sushi: cinco platos, con su precio en yenes, pasan como en una cinta. Si le pones el cursor encima se frena hasta detenerse, y se puede arrastrar con inercia.",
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
            en: "Real captures of the live site on a phone. The design is Daiara Flores's; the code is mine.",
            es: "Capturas reales del sitio en un teléfono. El diseño es de Daiara Flores; el código, mío.",
          },
        },
        {
          type: "p",
          text: {
            en: "Next to the reservation form there's a poster carousel; on a phone, tapping a poster opens it full screen. The form is simulated: the event isn't real, so nothing is sent.",
            es: "Junto al formulario de reserva hay un carrusel de afiches; en un teléfono, al tocar uno se abre a pantalla completa. El formulario es simulado: el evento no existe y no se envía nada.",
          },
        },
        {
          type: "p",
          text: {
            en: "I built the version without JavaScript first: the train moves with CSS and everything is visible. The scroll animations only run when there's JavaScript and the visitor hasn't asked for reduced motion.",
            es: "Primero hice la versión sin JavaScript: el tren avanza con CSS y todo el contenido está visible. Las animaciones al hacer scroll solo se activan si hay JavaScript y la persona no pidió reducir el movimiento.",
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
            en: "It's static Astro pages, `/` in Japanese and `/es/` in Spanish, built from the same components. The menu, gallery and posters are data files with a name per language. The language is decided on the server: a Vercel redirect sends anyone with a Spanish browser, or a saved choice, to `/es/`, with no script.",
            es: "Son páginas estáticas en Astro, `/` en japonés y `/es/` en español, hechas con los mismos componentes. El menú, la galería y los afiches son archivos de datos con un nombre por idioma. El idioma se decide en el servidor: una redirección de Vercel manda a `/es/` a quien tiene el navegador en español o ya eligió ese idioma, sin ningún script.",
          },
        },
        {
          type: "p",
          text: {
            en: "The fonts were the heavy part: each full Japanese font weighs about 600 KB, and the site only needs the characters it shows. A script cuts three of them down to those characters on every build. Images go through `astro:assets`.",
            es: "Lo pesado eran las fuentes: cada fuente japonesa completa pesa unos 600 KB, y el sitio solo necesita los caracteres que muestra. Un script recorta tres de ellas a esos caracteres en cada build. Las imágenes pasan por `astro:assets`.",
          },
        },
        {
          type: "p",
          text: {
            en: "For search and sharing I added `hreflang`, a sitemap, the event's structured data and a share image per language, which a script captures from the hero. Every push to `main` deploys to Vercel.",
            es: "Para buscadores y redes agregué `hreflang`, un sitemap, los datos estructurados del evento y una imagen para compartir por idioma, que un script captura de la portada. Cada push a `main` se despliega en Vercel.",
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
                es: "Los estilos, en la unidad de la maqueta.",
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
                en: "Packages, formatting and the commit hooks, with Conventional Commits.",
                es: "Paquetes, formato y los hooks de commit, con Conventional Commits.",
              },
            },
          ],
        },
      ],
    },
  ],
}

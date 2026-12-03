import cover from "@/assets/work/sushi-matsuri/cover.jpg"
import phones from "@/assets/work/sushi-matsuri/phones.jpg"
import type { Writeup } from "./types"

export const sushiMatsuri: Writeup = {
  slug: "sushi-matsuri",
  lead: {
    en: "This one started as homework. In my Japanese class we were asked to make up a festival and design a poster for it. We took it further and made the posters and a whole website too, for visitors who read Japanese or Spanish. Daiara Flores designed it and I built it.",
    es: "Este empezó como una tarea. En mi clase de japonés nos pidieron inventar un festival y hacerle un afiche. Lo llevamos más allá e hicimos los afiches y también una web completa, para visitantes que leen japonés o español. Daiara Flores la diseñó y yo la programé.",
  },
  pageTitle: {
    en: "Sushi Matsuri 2026: a bilingual landing page, designed by Daiara Flores",
    es: "Sushi Matsuri 2026: una página bilingüe, diseñada por Daiara Flores",
  },
  description: {
    en: "How I built the front end of Sushi Matsuri 2026, a landing page in Japanese and Spanish designed by UX/UI designer Daiara Flores, with Astro, Tailwind CSS and a sushi train that moves by itself.",
    es: "Cómo construí el front end de Sushi Matsuri 2026, una página en japonés y español diseñada por la diseñadora UX/UI Daiara Flores, con Astro, Tailwind CSS y un tren de sushi que avanza solo.",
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
            en: "The festival is made up, and the repository's README says so. Since it came out of a Japanese class, I made Japanese the main language, at the root of the address, and put the Spanish version under /es/.",
            es: "El festival es inventado, y el README del repositorio lo aclara. Como salió de una clase de japonés, dejé el japonés como idioma principal, en la raíz de la dirección, y puse la versión en español en /es/.",
          },
        },
        {
          type: "p",
          text: {
            en: "I made it with **Daiara Flores**, a UX/UI designer. She did the design, from the layout and the look to the mockups, which are the drawings of every screen. I did the front end, the part of the site you see and click. My one rule was to turn her mockups into a real site without changing anything she drew.",
            es: "Lo hice con **Daiara Flores**, diseñadora UX/UI. Ella hizo el diseño, desde la composición y el estilo hasta las maquetas, que son los dibujos de cada pantalla. Yo hice el front end, la parte del sitio que ves y tocas. Mi única regla era convertir sus maquetas en un sitio real sin cambiar nada de lo que dibujó.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Speaking the designer's language",
        es: "Hablar el idioma de la diseñadora",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Daiara's mockups come in two widths, 390 px for phones and 1240 px for desktop. Real screens come in every size in between, though. I didn't want to convert every measurement by hand, and I didn't want the site to slowly drift away from her design.",
            es: "Las maquetas de Daiara vienen en dos anchos, 390 px para teléfono y 1240 px para escritorio. Pero las pantallas de verdad tienen todos los tamaños de por medio. No quería convertir cada medida a mano, ni que el sitio se fuera alejando poco a poco de su diseño.",
          },
        },
        {
          type: "p",
          text: {
            en: "So I measured the whole site in a single unit, where **1u is 1px of the mockup**, and that unit grows or shrinks with the screen. It's like drawing on a map with its own scale. Every Tailwind number, like `w-10` or `mt-24`, means pixels of her design, so a value I read off her file goes straight into the code, and the two of us talk in the same numbers.",
            es: "Por eso medí todo el sitio con una sola unidad, donde **1u es 1px de la maqueta**, y esa unidad crece o se achica con la pantalla. Es como dibujar sobre un mapa con su propia escala. Cada número de Tailwind, como `w-10` o `mt-24`, son píxeles de su diseño, así que el valor que leo en su archivo pasa directo al código, y los dos hablamos con los mismos números.",
          },
        },
        {
          type: "p",
          text: {
            en: "The very small and very large screens took more care. Past about 416 px the unit grows more slowly, so a tablet gets more room instead of just a zoomed-in phone layout. On desktop, each full-screen section knows how tall it is in the mockup and shrinks its unit until it fits in the window.",
            es: "Las pantallas muy chicas y muy grandes me pidieron más cuidado. Pasados unos 416 px la unidad crece más despacio, para que una tableta gane espacio en vez de verse como un teléfono agrandado. En escritorio, cada sección de pantalla completa sabe cuánto mide en la maqueta y encoge su unidad hasta caber en la ventana.",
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
            en: "The page is one long scroll with a hero, the festival's story, a menu, a gallery and reservations. The menu is a sushi train. Five dishes, priced in yen, ride past like on the conveyor belt of a sushi bar. If you hover over it, it slows down until it stops, and you can grab it and drag it, and it keeps sliding for a moment when you let go.",
            es: "La página es un solo scroll con la portada, la historia del festival, el menú, una galería y las reservas. El menú es un tren de sushi. Cinco platos, con su precio en yenes, pasan como en la cinta de un restaurante de sushi. Si le pones el cursor encima se va frenando hasta detenerse, y lo puedes agarrar y arrastrar, y sigue deslizándose un momento cuando lo sueltas.",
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
            en: "Real captures of the live site on a phone. The design is Daiara Flores's and the code is mine.",
            es: "Capturas reales del sitio en un teléfono. El diseño es de Daiara Flores y el código es mío.",
          },
        },
        {
          type: "p",
          text: {
            en: "Next to the reservation form there's a poster carousel, and on a phone, tapping a poster opens it full screen. I kept the form simulated on purpose. Since the event isn't real, nothing gets sent.",
            es: "Junto al formulario de reserva hay un carrusel de afiches, y en un teléfono, al tocar uno se abre a pantalla completa. El formulario lo dejé simulado a propósito. Como el evento no existe, no se envía nada.",
          },
        },
        {
          type: "p",
          text: {
            en: "I built the version without JavaScript first, so even if the animations never load, the train still moves with plain CSS and all the content is there. The scroll animations only run when JavaScript is available and the visitor hasn't asked their device for reduced motion.",
            es: "Primero hice la versión sin JavaScript, así que aunque las animaciones no carguen, el tren igual avanza solo con CSS y todo el contenido está ahí. Las animaciones al hacer scroll solo se activan si hay JavaScript y la persona no le pidió a su dispositivo reducir el movimiento.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Japanese first, and light to load",
        es: "Japonés primero, y liviano de cargar",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The site is made of static Astro pages, which means they're built once ahead of time and served as finished files, so they load fast. `/` is in Japanese and `/es/` in Spanish, and both are built from the same components. The menu, the gallery and the posters are data files with a name in each language. The language is chosen on the server. A Vercel redirect sends anyone whose browser is in Spanish, or who already picked Spanish, to `/es/`, without running any script.",
            es: "El sitio son páginas estáticas en Astro, o sea, se arman una vez de antemano y se sirven como archivos ya listos, así que cargan rápido. `/` está en japonés y `/es/` en español, y las dos salen de los mismos componentes. El menú, la galería y los afiches son archivos de datos con un nombre en cada idioma. El idioma se decide en el servidor. Una redirección de Vercel manda a `/es/` a quien tiene el navegador en español o ya eligió ese idioma, sin correr ningún script.",
          },
        },
        {
          type: "p",
          text: {
            en: "The fonts were the heaviest part. A full Japanese font weighs about 600 KB, because it carries thousands of characters, and the site only needs the ones it shows. So a script trims three of the fonts down to just those characters, every time the site is built. The images go through `astro:assets`, which resizes and compresses them.",
            es: "Lo más pesado eran las fuentes. Una fuente japonesa completa pesa unos 600 KB, porque trae miles de caracteres, y el sitio solo necesita los que muestra. Así que un script recorta tres de las fuentes a solo esos caracteres, cada vez que se construye el sitio. Las imágenes pasan por `astro:assets`, que les cambia el tamaño y las comprime.",
          },
        },
        {
          type: "p",
          text: {
            en: "So that search engines and social networks understand the site, I added `hreflang` (which tells Google there are two language versions), a sitemap, the event's structured data and a share image for each language, which a script captures from the hero. Every push to `main` deploys to Vercel on its own. Only our class saw it, but everyone really liked it, and it was the best mini project of the class. The school will probably have students build sites like this in the future.",
            es: "Para que los buscadores y las redes entiendan el sitio, agregué `hreflang` (que le dice a Google que hay dos versiones de idioma), un sitemap, los datos estructurados del evento y una imagen para compartir por idioma, que un script captura de la portada. Cada push a `main` se despliega solo en Vercel. Solo lo vio nuestra clase, pero a todos les gustó mucho, y fue el mejor mini proyecto del curso. Probablemente la institución ponga a hacer sitios en este estilo más adelante.",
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

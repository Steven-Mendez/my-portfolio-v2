import pfHero from "@/assets/work/portfolio/hero.jpg"
import type { Writeup } from "./types"

export const portfolio: Writeup = {
  slug: "portfolio",
  lead: {
    en: "This is the site you're reading, and I designed and coded it myself. It had to show my work in English and Spanish, load fast and be easy to read, and I wanted it to feel like opening the booklet of a record. The record is Bocanada, Gustavo Cerati's 1999 album.",
    es: "Este es el sitio que estás leyendo, y lo diseñé y lo programé yo. Tenía que mostrar mi trabajo en inglés y en español, cargar rápido y leerse fácil, y quería que se sintiera como abrir el libreto de un disco. El disco es Bocanada, de Gustavo Cerati (1999).",
  },
  pageTitle: {
    en: "My Astro portfolio, inspired by Bocanada",
    es: "Mi portfolio en Astro, inspirado en Bocanada",
  },
  description: {
    en: "How I built this portfolio with Astro, Tailwind CSS and GSAP, why its look comes from Gustavo Cerati's Bocanada, and how I kept it fast and easy to find.",
    es: "Cómo hice este portfolio con Astro, Tailwind CSS y GSAP, por qué su aspecto viene de Bocanada de Gustavo Cerati y cómo lo mantuve rápido y fácil de encontrar.",
  },
  // The Work list shows this as the project's tile: the home page.
  cover: {
    image: pfHero,
    alt: {
      en: "The home page of this site: the name STEVEN MENDEZ split around a portrait in cobalt blue and smoke",
      es: "La página de inicio de este sitio: el nombre STEVEN MENDEZ partido alrededor de un retrato en azul cobalto y humo",
    },
  },
  role: {
    en: "Designer and developer",
    es: "Diseñador y desarrollador",
  },
  published: "2026-10-27",
  updated: "2026-12",
  mood: { opening: "cobalt" },
  chapters: [
    {
      heading: { en: "Why Bocanada", es: "Por qué Bocanada" },
      blocks: [
        {
          type: "p",
          text: {
            en: "A portfolio is basically a résumé you can walk through. I wanted mine to have a personality, so I borrowed one from a record I love.",
            es: "Un portfolio es, en el fondo, un currículum que se puede recorrer. Yo quería que el mío tuviera personalidad, así que se la pedí prestada a un disco que me encanta.",
          },
        },
        {
          type: "p",
          text: {
            en: "Bocanada is Cerati's first album after Soda Stereo and my favourite of his. It's slower, stranger and more personal than anything he'd done before, and that felt right for a site made by one person.",
            es: "Bocanada es el primer disco de Cerati después de Soda Stereo y mi favorito de los suyos. Es más lento, más raro y más personal que todo lo que hizo antes, y me pareció que le quedaba bien a un sitio hecho por una sola persona.",
          },
        },
        {
          type: "p",
          text: {
            en: "That doesn't mean the site copies the album. I took only a few of its colours and marks and turned them into rules for myself.",
            es: "Eso no quiere decir que el sitio copie el disco. Tomé solo unos cuantos de sus colores y marcas, y los convertí en reglas para mí mismo.",
          },
        },
      ],
    },
    {
      heading: {
        en: "What I took from the record",
        es: "Lo que tomé del disco",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "If you've seen the cover, you'll probably recognise a few things.",
            es: "Si has visto la portada, seguro vas a reconocer algunas cosas.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The colours.** The cobalt blue, the smoke and the dark ink come from the cover, and I added paper for the light sections.",
              "**The red dots.** They come from the inner sleeve, and they float slowly behind some sections.",
              "**The red rhombus and the thin red line.** They're the only two accents on the site.",
              "**The home page.** It's a nod to the cover, with my name split around a portrait in blue and smoke.",
            ],
            es: [
              "**Los colores.** El azul cobalto, el humo y la tinta oscura vienen de la portada, y les sumé papel para las secciones claras.",
              "**Los puntos rojos.** Vienen del interior de la funda y flotan despacio detrás de algunas secciones.",
              "**El rombo rojo y la línea roja fina.** Son los únicos dos acentos del sitio.",
              "**La página de inicio.** Es un guiño a la portada, con mi nombre partido alrededor de un retrato en azul y humo.",
            ],
          },
        },
        {
          type: "p",
          text: {
            en: "Even the order of the page follows the record. Side A is the home page and Work, where each tile works like the cover of a project's own page. Side B is Experience and Stack.",
            es: "Hasta el orden de la página sigue al disco. El lado A es la página de inicio y Proyectos, donde cada tarjeta funciona como la portada de la página de un proyecto. El lado B es Experiencia y Stack.",
          },
        },
        {
          type: "custom",
          component: "SpreadViewer",
          span: "wide",
          caption: {
            en: "The site as a booklet, in two spreads of real captures.",
            es: "El sitio como libreto, en dos dobles páginas con capturas reales.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Four rules to keep it together",
        es: "Cuatro reglas para que no se desarme",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Each section has its own layout, and that's where it could easily have turned into a patchwork. To keep it feeling like one site, I gave myself four rules and stuck to them. Two of them are about what I chose not to do.",
            es: "Cada sección tiene su propio diseño, y ahí es donde fácilmente se podía volver un rompecabezas de piezas sueltas. Para que se sintiera como un solo sitio, me puse cuatro reglas y las respeté. Dos de ellas son sobre lo que decidí no hacer.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**Two tones.** Dark and light, like a record sleeve and its booklet, and everything has to read well on both.",
              "**Red is only for marks.** I use it for lines and rhombuses, never for text.",
              "**One type scale.** The same kind of title is always the same size, whatever the section.",
              "**Nothing moves forever.** Only the dots keep moving. Everything else moves once, when it appears, and then stays put.",
            ],
            es: [
              "**Dos tonos.** Oscuro y claro, como la funda de un disco y su libreto, y todo tiene que leerse bien en los dos.",
              "**El rojo es solo para marcar.** Lo uso en líneas y rombos, nunca en texto.",
              "**Una sola escala tipográfica.** El mismo tipo de título siempre mide lo mismo, sea cual sea la sección.",
              "**Nada se mueve para siempre.** Solo los puntos siguen en movimiento. Lo demás se mueve una vez, al aparecer, y después se queda quieto.",
            ],
          },
        },
      ],
    },
    {
      heading: {
        en: "Written down once, used everywhere",
        es: "Escrito una vez, usado en todos lados",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Rules only help if you can't break them by accident. So the colours, sizes and spacing live in one place, the stylesheet, a bit like a paint palette that every section has to dip into. Nobody picks a colour by hand.",
            es: "Las reglas solo sirven si no las puedes romper sin darte cuenta. Por eso los colores, los tamaños y los espacios viven en un solo lugar, la hoja de estilos, un poco como una paleta de pintura de la que todas las secciones tienen que tomar. Nadie elige un color a mano.",
          },
        },
        {
          type: "p",
          text: {
            en: "The colophon below, the little credits page a booklet usually has, reads its values straight from that stylesheet rather than from a copy I typed out. So it can't go out of date.",
            es: "El colofón de abajo, esa paginita de créditos que suelen tener los libretos, lee sus valores directo de esa hoja de estilos y no de una copia que yo haya escrito a mano. Así no puede quedar desactualizado.",
          },
        },
        {
          type: "custom",
          component: "Rules",
          span: "wide",
          caption: {
            en: "The colophon, with the colour tokens and type roles read straight from the site's stylesheet.",
            es: "El colofón, con los tokens de color y los roles tipográficos leídos directo de la hoja de estilos del sitio.",
          },
          text: {
            en: "Tokens ink navy cobalt ice paper red Geist Geist Mono",
            es: "Tokens ink navy cobalt ice paper red Geist Geist Mono",
          },
        },
        {
          type: "p",
          text: {
            en: "Behind the look, I kept the engineering simple. It's a static site built with Astro, which means every page is put together ahead of time, like printing a booklet before anyone asks for it, so it loads fast. It comes in English and Spanish, and a check called Lighthouse CI looks at speed, accessibility and SEO on every build.",
            es: "Detrás del diseño, la parte técnica la mantuve simple. Es un sitio estático hecho con Astro, o sea que cada página se arma de antemano, como imprimir el libreto antes de que alguien lo pida, y por eso carga rápido. Está en inglés y español, y en cada build una revisión llamada Lighthouse CI mide velocidad, accesibilidad y SEO.",
          },
        },
        {
          type: "p",
          text: {
            en: "On 3 December 2026 I ran Lighthouse against www.stevenampaiz.com on mobile, and it scored 100 in all four categories: Performance, Accessibility, Best Practices and SEO.",
            es: "El 3 de diciembre de 2026 corrí Lighthouse contra www.stevenampaiz.com en móvil, y sacó 100 en las cuatro categorías: rendimiento, accesibilidad, buenas prácticas y SEO.",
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
              name: "Astro 7",
              why: {
                en: "Builds the site ahead of time in English and Spanish, with optimised images and fonts, so it loads fast.",
                es: "Arma el sitio de antemano en inglés y español, con imágenes y fuentes optimizadas, para que cargue rápido.",
              },
            },
            {
              name: "Tailwind CSS 4",
              why: {
                en: "Where the colours, sizes and spacing are defined once and reused everywhere.",
                es: "Donde los colores, tamaños y espacios se definen una vez y se reutilizan en todo el sitio.",
              },
            },
            {
              name: "GSAP 3",
              why: {
                en: "The entrance animations. Without JavaScript, or if you've asked your device for less motion, the page simply stays still.",
                es: "Las animaciones de entrada. Sin JavaScript, o si le pediste a tu dispositivo menos movimiento, la página simplemente se queda quieta.",
              },
            },
            {
              name: "TypeScript 6",
              why: {
                en: "Every text has its English and Spanish side by side, and the code won't build if one of them is missing.",
                es: "Cada texto tiene su versión en inglés y en español lado a lado, y el código no compila si falta una.",
              },
            },
            {
              name: "Geist · Geist Mono",
              why: {
                en: "One font for reading, and a mono one for the small labels.",
                es: "Una fuente para leer, y una mono para las etiquetas pequeñas.",
              },
            },
            {
              name: "Lighthouse CI",
              why: {
                en: "Checks speed, accessibility and SEO on every build.",
                es: "Revisa velocidad, accesibilidad y SEO en cada build.",
              },
            },
            {
              name: "Generated textures",
              why: {
                en: "The blue fur and the smoke are generated images based on the album. The portrait is really me.",
                es: "La piel azul y el humo son imágenes generadas a partir del disco. El retrato sí soy yo.",
              },
            },
          ],
        },
      ],
    },
  ],
}

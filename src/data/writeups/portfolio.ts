import pfHero from "@/assets/work/portfolio/hero.jpg"
import type { Writeup } from "./types"

export const portfolio: Writeup = {
  slug: "portfolio",
  lead: {
    en: "This is the site you're reading; I designed and coded it myself. I wanted it to feel like opening a record's booklet, and the record is Bocanada, Gustavo Cerati's 1999 album: that's where the colours, the red rhombuses and the dots come from.",
    es: "Este es el sitio que estás leyendo; lo diseñé y lo programé yo. Quería que se sintiera como abrir el libreto de un disco, y el disco es Bocanada, de Gustavo Cerati (1999): de ahí salen los colores, los rombos rojos y los puntos.",
  },
  pageTitle: {
    en: "Astro Portfolio Build, Bocanada-Inspired",
    es: "Portfolio en Astro inspirado en Bocanada",
  },
  description: {
    en: "How this portfolio is built with Astro, Tailwind CSS and GSAP, and why its look comes from Gustavo Cerati's Bocanada. Performance, SEO and design notes.",
    es: "Cómo está hecho este portfolio con Astro, Tailwind CSS y GSAP, y por qué su aspecto viene de Bocanada de Gustavo Cerati. Notas de rendimiento, SEO y diseño.",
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
            en: "Bocanada is Cerati's first album after Soda Stereo and my favourite of his: slower, stranger and more personal than anything before it. That seemed right for a site made by one person.",
            es: "Bocanada es el primer disco de Cerati después de Soda Stereo y mi favorito de los suyos: más lento, más raro y más personal que todo lo anterior. Me pareció lo justo para un sitio hecho por una sola persona.",
          },
        },
        {
          type: "p",
          text: {
            en: "The site doesn't copy the album. I borrowed a few colours and marks and turned them into rules.",
            es: "El sitio no copia el disco. Le tomé prestados unos cuantos colores y marcas, y los convertí en reglas.",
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
          type: "list",
          items: {
            en: [
              "**The colours.** Cobalt blue, smoke and dark ink from the cover, plus paper for the light sections.",
              "**The red dots.** From the inner sleeve; they float slowly behind some sections.",
              "**The red rhombus and the thin red line.** The only two accents on the site.",
              "**The home page.** It recalls the cover: my name split around a portrait in blue and smoke.",
            ],
            es: [
              "**Los colores.** Azul cobalto, humo y tinta oscura de la portada, más papel para las secciones claras.",
              "**Los puntos rojos.** Vienen del interior de la funda y flotan despacio detrás de algunas secciones.",
              "**El rombo rojo y la línea roja fina.** Los únicos dos acentos del sitio.",
              "**La página de inicio.** Recuerda la portada: mi nombre partido alrededor de un retrato en azul y humo.",
            ],
          },
        },
        {
          type: "p",
          text: {
            en: "The structure follows the record too. Side A is the home page and Work, where each tile is the cover of a project's page. Side B is Experience and Stack.",
            es: "La estructura también sigue al disco. El lado A es la página de inicio y Proyectos, donde cada tarjeta es la portada de la página de un proyecto. El lado B es Experiencia y Stack.",
          },
        },
        {
          type: "custom",
          component: "SpreadViewer",
          span: "wide",
          caption: {
            en: "The site as a booklet: real captures, in two spreads.",
            es: "El sitio como libreto: capturas reales, en dos dobles páginas.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Four rules for one look",
        es: "Cuatro reglas, un solo aspecto",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Every section has its own layout and still had to look like the same site. I gave myself four rules.",
            es: "Cada sección tiene su propio diseño, y aun así tenía que verse como el mismo sitio. Me puse cuatro reglas.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**Two tones.** Dark and light, like a record sleeve and its booklet. Everything reads well on both.",
              "**Red marks; it never writes.** Lines and rhombuses only, never text.",
              "**One type scale.** The same kind of title is always the same size.",
              "**Nothing moves forever.** Only the dots keep moving; everything else moves once, when it appears.",
            ],
            es: [
              "**Dos tonos.** Oscuro y claro, como la funda de un disco y su libreto. Todo se lee bien en los dos.",
              "**El rojo marca, nunca escribe.** Solo en líneas y rombos, nunca en texto.",
              "**Una sola escala tipográfica.** El mismo tipo de título siempre mide lo mismo.",
              "**Nada se mueve para siempre.** Solo los puntos siguen en movimiento; lo demás se mueve una vez, al aparecer.",
            ],
          },
        },
      ],
    },
    {
      heading: {
        en: "Defined once, in the stylesheet",
        es: "Definido una vez, en la hoja de estilos",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Colours, sizes and spacing are defined once, in the stylesheet. The colophon below reads them from there, not from a hand-made copy, so it can't go out of date.",
            es: "Colores, tamaños y espacios se definen una sola vez, en la hoja de estilos. El colofón de abajo los lee de ahí, no de una copia hecha a mano: no puede quedar desactualizado.",
          },
        },
        {
          type: "custom",
          component: "Rules",
          span: "wide",
          caption: {
            en: "The colophon: the colour tokens and type roles, read from the site's stylesheet.",
            es: "El colofón: los tokens de color y los roles tipográficos, leídos de la hoja de estilos del sitio.",
          },
          text: {
            en: "Tokens ink navy cobalt ice paper red Geist Geist Mono",
            es: "Tokens ink navy cobalt ice paper red Geist Geist Mono",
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
                en: "A fast static site in English and Spanish, with optimised images and fonts.",
                es: "Un sitio estático y rápido en inglés y español, con imágenes y fuentes optimizadas.",
              },
            },
            {
              name: "Tailwind CSS 4",
              why: {
                en: "Colours, sizes and spacing defined once and reused everywhere.",
                es: "Colores, tamaños y espacios definidos una vez y reutilizados en todo el sitio.",
              },
            },
            {
              name: "GSAP 3",
              why: {
                en: "The entrance animations. Without JavaScript, or with reduced motion, the page simply stays still.",
                es: "Las animaciones de entrada. Sin JavaScript, o con movimiento reducido, la página simplemente se queda quieta.",
              },
            },
            {
              name: "TypeScript 6",
              why: {
                en: "The content is typed, with both languages side by side so no text goes missing.",
                es: "El contenido está tipado, con los dos idiomas lado a lado para que no falte ningún texto.",
              },
            },
            {
              name: "Geist · Geist Mono",
              why: {
                en: "One font for reading and a mono font for small labels.",
                es: "Una fuente para leer y una mono para las etiquetas pequeñas.",
              },
            },
            {
              name: "Lighthouse CI",
              why: {
                en: "Every build checks speed, accessibility and SEO.",
                es: "Cada build revisa velocidad, accesibilidad y SEO.",
              },
            },
            {
              name: "Generated textures",
              why: {
                en: "The blue fur and the smoke are generated images based on the album. The portrait is me.",
                es: "La piel azul y el humo son imágenes generadas a partir del disco. El retrato soy yo.",
              },
            },
          ],
        },
      ],
    },
  ],
}

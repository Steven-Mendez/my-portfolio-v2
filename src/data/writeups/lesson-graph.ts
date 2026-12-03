import coverImage from "@/assets/work/lesson-graph/cover.png"
import type { Writeup } from "./types"

/**
 * The builder's six notes, shared by the annotated wireframe (which draws
 * them as numbered pins) and the reading time. They are the write-up's own
 * descriptions of the editor; nothing here is new.
 */
const notes = [
  {
    name: { en: "Subgraphs", es: "Subgrafos" },
    text: {
      en: "Groups of steps for one part of the topic, ordered by priority.",
      es: "Grupos de pasos de una parte del tema, ordenados por prioridad.",
    },
  },
  {
    name: {
      en: "Select a step, see what depends on it",
      es: "Eliges un paso y ves qué depende de él",
    },
    text: {
      en: "The nodes are kept in topological order, so the editor can highlight everything that comes after a step.",
      es: "Los nodos se mantienen en orden topológico, así que el editor puede resaltar todo lo que viene después de un paso.",
    },
  },
  {
    name: {
      en: "More than one way to arrange it",
      es: "Más de una forma de acomodarlo",
    },
    text: {
      en: "No layout suits every graph. Dagre, a grid and one column per subgraph sit behind the same interface, and the author switches between them.",
      es: "Ninguna distribución le sirve a todos los grafos. Dagre, una cuadrícula y una columna por subgrafo están detrás de la misma interfaz, y el autor cambia entre ellas.",
    },
  },
  {
    name: { en: "Generate with AI", es: "Generar con IA" },
    text: {
      en: "The author writes a prompt or attaches files. A FastAPI service asks OpenAI for the flowchart with structured outputs, so the answer always arrives in the shape the editor expects.",
      es: "El autor escribe una instrucción o adjunta archivos. Un servicio en FastAPI le pide el diagrama a OpenAI con salidas estructuradas, así que la respuesta siempre llega con la forma que el editor espera.",
    },
  },
  {
    name: { en: "Nothing is lost", es: "Nada se pierde" },
    text: {
      en: "The editor saves by itself and keeps the flowchart's identifier in the address. A read-only mode shows a flowchart without the risk of changing it.",
      es: "El editor guarda solo y mantiene el identificador del diagrama en la dirección. Un modo de solo lectura muestra un diagrama sin riesgo de cambiarlo.",
    },
  },
  {
    name: {
      en: "One door in and out",
      es: "Una sola puerta de entrada y salida",
    },
    text: {
      en: "Import and export go through a single serializer, so everything that reads a flowchart gets the same shape.",
      es: "Importar y exportar pasan por un único serializador, así que todo lo que lee un diagrama recibe la misma forma.",
    },
  },
] as const

export const lessonGraph: Writeup = {
  // Client work for MILRD AI: the code is private, so no screens and no code.
  // Everything drawn is a schematic built from what the write-up describes.
  // The cover image is the Work list's tile (`design/lesson-graph/cover.mjs`);
  // the page's own cover is the animated flowchart in `custom/lesson-graph/Hero.astro`.
  slug: "lesson-graph",
  cover: {
    image: coverImage,
    alt: {
      en: "A drawing of a flowchart: seven boxes linked from top to bottom, one path lit in pale blue, on a cobalt field.",
      es: "Un dibujo de un diagrama de flujo: siete cajas enlazadas de arriba abajo, un camino iluminado en azul claro, sobre un fondo cobalto.",
    },
  },
  lead: {
    en: "MILRD AI teaches medicine with flowcharts, which used to be drawn outside the product. I built the editor where you now draw them, or generate them with AI, inside their training platform. The same flowcharts reach students through Telegram bots.",
    es: "MILRD AI enseña medicina con diagramas de flujo, que antes se dibujaban fuera del producto. Construí el editor donde ahora se dibujan, o se generan con IA, dentro de su plataforma de entrenamiento. Los mismos diagramas llegan a los estudiantes por bots de Telegram.",
  },
  pageTitle: {
    en: "Lesson Graph: React Flow Editor with AI Generation",
    es: "Grafo de Lecciones: editor en React Flow con generación por IA",
  },
  description: {
    en: "How I built a study-flowchart editor for MILRD AI's virtual training platform: React Flow, interchangeable layouts, AI generation with FastAPI and OpenAI, and an AI tutor in Django.",
    es: "Cómo construí un editor de diagramas de estudio para la plataforma de entrenamiento virtual de MILRD AI: React Flow, distribuciones intercambiables, generación por IA con FastAPI y OpenAI, y un tutor de IA en Django.",
  },
  role: {
    en: "Full-stack and AI engineer, direct contract",
    es: "Ingeniero full stack e IA, contrato directo",
  },
  published: "2026-12-02",
  updated: "2026-12",
  mood: { opening: "cobalt" },
  chapters: [
    {
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "At MILRD AI a medical topic is a chain of steps. Each one leads to the next, and a student learns it by walking the chain. Those flowcharts used to be made outside the product, and my job was to bring them inside.",
            es: "En MILRD AI un tema de medicina es una cadena de pasos. Cada uno lleva al siguiente, y el estudiante lo aprende recorriendo la cadena. Esos diagramas se hacían fuera del producto, y mi trabajo fue traerlos adentro.",
          },
        },
        {
          type: "p",
          text: {
            en: "Here's that walk on a made-up flowchart about tea. Use the buttons or the arrow keys.",
            es: "Este es ese recorrido en un diagrama inventado sobre preparar té. Usa los botones o las flechas del teclado.",
          },
        },
        {
          type: "custom",
          component: "WalkPath",
          span: "wide",
          caption: {
            en: "Walking a flowchart one step at a time. Illustrative: the steps are about tea, not course content.",
            es: "Recorrer un diagrama un paso a la vez. Ilustrativo: los pasos son sobre el té, no contenido de un curso.",
          },
          text: {
            en: "Fill the kettle. Boil the water. Warm the cup. Pour the water over the tea. Let it steep. Tea. After this: the steps that come next.",
            es: "Llena la tetera. Hierve el agua. Entibia la taza. Sirve el agua sobre el té. Deja reposar. Té. Después de este: los pasos que siguen.",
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
            en: "The product has three pieces:",
            es: "El producto tiene tres piezas:",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The builder.** Mine, from start to finish. It's where a flowchart is drawn by hand or generated with AI.",
              "**The virtual training platform.** The company's main product, built by a larger team. The builder lives inside it.",
              "**The Telegram bots.** They carry the same flowcharts and study content to the student's phone.",
            ],
            es: [
              "**El constructor.** Mío, de principio a fin. Es donde un diagrama se dibuja a mano o se genera con IA.",
              "**La plataforma de entrenamiento virtual.** El producto principal de la empresa, hecho por un equipo más grande. El constructor vive dentro de ella.",
              "**Los bots de Telegram.** Llevan los mismos diagramas y el contenido de estudio al teléfono del estudiante.",
            ],
          },
        },
        {
          type: "p",
          text: {
            en: "What I built or wrote: the builder, the flowchart's JSON specification and the AI tutor's backend. The rest of the platform is the team's. The builder is a React app on React Flow, and each number in the drawing is something it does.",
            es: "Lo que construí o escribí: el constructor, la especificación JSON del diagrama y el backend del tutor de IA. El resto de la plataforma es del equipo. El constructor es una app en React sobre React Flow, y cada número del dibujo es algo que hace.",
          },
        },
        {
          type: "custom",
          component: "BuilderWireframe",
          span: "wide",
          data: { notes },
          caption: {
            en: "The builder, as an annotated wireframe: a drawing of the layout, not a capture (the code is private).",
            es: "El constructor, como wireframe anotado: un dibujo de la disposición, no una captura (el código es privado).",
          },
          text: {
            en: notes.map((n) => `${n.name.en}. ${n.text.en}`),
            es: notes.map((n) => `${n.name.es}. ${n.text.es}`),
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
            en: "**No layout suits every graph.** So I didn't pick one for the author. Dagre, a grid and one column per subgraph sit behind the same interface, and the author switches between them.",
            es: "**Ninguna distribución le sirve a todos los grafos.** Así que no elegí una por el autor. Dagre, una cuadrícula y una columna por subgrafo están detrás de la misma interfaz, y el autor cambia entre ellas.",
          },
        },
        {
          type: "p",
          text: {
            en: "**A generated flowchart has to open like a hand-made one.** The author writes a prompt or attaches files, and a FastAPI service asks OpenAI for the flowchart with structured outputs, so the answer always arrives in the shape the editor expects.",
            es: "**Un diagrama generado tiene que abrirse como uno hecho a mano.** El autor escribe una instrucción o adjunta archivos, y un servicio en FastAPI le pide el diagrama a OpenAI con salidas estructuradas, así que la respuesta siempre llega con la forma que el editor espera.",
          },
        },
        {
          type: "p",
          text: {
            en: "**The AI tutor.** In the platform, a tutor takes the student through a flowchart one step at a time. It marks each answer correct, partly correct or incorrect and says what was missing. The prompts are chained in small modules.",
            es: "**El tutor de IA.** En la plataforma, un tutor lleva al estudiante por un diagrama paso a paso. Marca cada respuesta como correcta, parcialmente correcta o incorrecta y dice qué faltó. Los prompts están encadenados en módulos pequeños.",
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
            en: "The flowchart is the contract. It is a directed acyclic graph in JSON, and I wrote its specification. The builder produces it; the training platform and the bots read it. The bots run on FastAPI and handle study content for exams such as the MCAT and the USMLE.",
            es: "El diagrama es el contrato. Es un grafo dirigido acíclico en JSON, y yo escribí su especificación. El constructor lo produce; la plataforma de entrenamiento y los bots lo leen. Los bots corren sobre FastAPI y manejan contenido de estudio para exámenes como el MCAT y el USMLE.",
          },
        },
        {
          type: "diagram",
          src: "/work/lesson-graph/architecture",
          wide: { width: 940, height: 480 },
          tall: { width: 468, height: 560 },
          alt: {
            en: "Architecture: the flowchart builder, in React and React Flow, calls a FastAPI generation API that uses OpenAI structured outputs. The builder produces a flowchart, a directed acyclic graph in JSON. That flowchart feeds the virtual training platform in Django, both its lessons, where the builder is embedded, and its AI tutor, and it feeds the study bots on Telegram.",
            es: "Arquitectura: el constructor de diagramas, en React y React Flow, llama a una API de generación en FastAPI que usa salidas estructuradas de OpenAI. El constructor produce un diagrama, un grafo dirigido acíclico en JSON. Ese diagrama alimenta la plataforma de entrenamiento virtual en Django, tanto sus lecciones, donde el constructor está integrado, como su tutor de IA, y alimenta los bots de estudio en Telegram.",
          },
          caption: {
            en: "How the pieces connect.",
            es: "Cómo se conectan las piezas.",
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
              "**Agree on the data before the screens.** With the flowchart specified in writing, the editor, the platform and the bots were built against the same thing.",
              "**Ask the model for a shape, not for prose.** With structured outputs, a generated flowchart opens in the editor just like one made by hand.",
              "**Don't choose the layout for the author.** Swappable layouts cost less than one that suits every graph.",
            ],
            es: [
              "**Acordar los datos antes que las pantallas.** Con el diagrama especificado por escrito, el editor, la plataforma y los bots se pudieron construir cada uno contra lo mismo.",
              "**Pedirle al modelo una forma, no un texto.** Con salidas estructuradas, un diagrama generado se abre en el editor igual que uno hecho a mano.",
              "**No elegir la distribución por el autor.** Distribuciones intercambiables costaron menos que una que sirva a todos los grafos.",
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
              name: "React · React Flow",
              why: {
                en: "The editor: the canvas, the nodes and the connections.",
                es: "El editor: el lienzo, los nodos y las conexiones.",
              },
            },
            {
              name: "Dagre",
              why: {
                en: "Automatic layout of the graph.",
                es: "La distribución automática del grafo.",
              },
            },
            {
              name: "Zustand",
              why: {
                en: "The editor's state, in one store.",
                es: "El estado del editor, en un solo store.",
              },
            },
            {
              name: "TypeScript",
              why: {
                en: "Types for the flowchart, shared by the editor and its serializer.",
                es: "Tipos para el diagrama, compartidos por el editor y su serializador.",
              },
            },
            {
              name: "Python · FastAPI",
              why: {
                en: "The generation API and the Telegram bots.",
                es: "La API de generación y los bots de Telegram.",
              },
            },
            {
              name: "OpenAI",
              why: {
                en: "Generating flowcharts, with structured outputs.",
                es: "La generación de diagramas, con salidas estructuradas.",
              },
            },
            {
              name: "Django",
              why: {
                en: "The virtual training platform and its AI tutor.",
                es: "La plataforma de entrenamiento virtual y su tutor de IA.",
              },
            },
          ],
        },
      ],
    },
  ],
}

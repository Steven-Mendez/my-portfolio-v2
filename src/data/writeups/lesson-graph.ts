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
      en: "The nodes are kept in topological order, which lets the editor highlight everything that comes after a step.",
      es: "Los nodos se guardan en orden topológico; por eso el editor puede resaltar todo lo que viene después de un paso.",
    },
  },
  {
    name: {
      en: "More than one way to arrange it",
      es: "Más de una forma de acomodarlo",
    },
    text: {
      en: "No layout suits every graph. Dagre, a grid and one column per subgraph sit behind the same interface, and the author switches between them. That cost me less than hunting for the one layout that fits them all.",
      es: "Ninguna distribución sirve para todos los grafos. Dagre, una cuadrícula y una columna por subgrafo comparten la misma interfaz, y el autor cambia entre ellas. Me costó menos que buscar la que sirviera para todos.",
    },
  },
  {
    name: { en: "Generate with AI", es: "Generar con IA" },
    text: {
      en: "The author writes a prompt or attaches files. A FastAPI service asks OpenAI for the flowchart with structured outputs, so the answer always arrives in the shape the editor expects.",
      es: "El autor escribe una instrucción o adjunta archivos. Un servicio en FastAPI le pide el diagrama a OpenAI con salidas estructuradas, y la respuesta siempre llega con la forma que el editor espera.",
    },
  },
  {
    name: { en: "Nothing is lost", es: "Nada se pierde" },
    text: {
      en: "The editor saves by itself and keeps the flowchart's identifier in the address. A read-only mode shows a flowchart without the risk of changing it.",
      es: "El editor guarda solo y mantiene el identificador del diagrama en la dirección. El modo de solo lectura muestra un diagrama sin riesgo de cambiarlo.",
    },
  },
  {
    name: {
      en: "One door in and out",
      es: "Una sola puerta de entrada y salida",
    },
    text: {
      en: "Import and export go through a single serializer, so everything that reads a flowchart gets the same shape.",
      es: "Importar y exportar pasan por un único serializador: todo lo que lee un diagrama recibe la misma forma.",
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
    en: "MILRD AI teaches medicine with flowcharts, and they used to draw them outside their platform. I built the editor that now lives inside it: you draw them right there, or ask the AI to generate them. Those same flowcharts then reach students through Telegram bots.",
    es: "MILRD AI enseña medicina con diagramas de flujo, y antes los dibujaban fuera de su plataforma. Yo hice el editor que ahora vive adentro: los dibujas ahí mismo o le pides a la IA que los genere. Después esos mismos diagramas les llegan a los estudiantes por bots de Telegram.",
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
      heading: {
        en: "Flowcharts drawn elsewhere",
        es: "Diagramas dibujados afuera",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "At MILRD AI a medical topic is a chain of steps: each one leads to the next, and the student learns it by walking the chain.",
            es: "En MILRD AI un tema de medicina es una cadena de pasos: cada uno lleva al siguiente, y el estudiante aprende recorriéndola.",
          },
        },
        {
          type: "p",
          text: {
            en: "Here's that walk on a made-up flowchart about making tea. Use the buttons or the arrow keys.",
            es: "Así se recorre uno, en este caso un diagrama inventado sobre preparar té. Usa los botones o las flechas del teclado.",
          },
        },
        {
          type: "custom",
          component: "WalkPath",
          span: "wide",
          caption: {
            en: "A flowchart, one step at a time. Illustrative: the steps are about tea, not course content.",
            es: "Un diagrama, paso a paso. Ilustrativo: los pasos son sobre té, no contenido de un curso.",
          },
          text: {
            en: "Fill the kettle. Boil the water. Warm the cup. Pour the water over the tea. Let it steep. Tea. After this: the steps that come next.",
            es: "Llena la tetera. Hierve el agua. Entibia la taza. Sirve el agua sobre el té. Deja reposar. Té. Después de este: los pasos que siguen.",
          },
        },
      ],
    },
    {
      heading: {
        en: "My part of the platform",
        es: "Mi parte de la plataforma",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The virtual training platform is the company's main product, built by a larger team. My part, start to finish, is the builder that lives inside it: where a flowchart is drawn by hand or generated with AI. I also wrote the flowchart's JSON specification and the AI tutor's backend.",
            es: "La plataforma de entrenamiento virtual es el producto principal de la empresa, y la hizo un equipo más grande. Lo mío, de principio a fin, es el constructor que vive dentro: ahí un diagrama se dibuja a mano o se genera con IA. También escribí la especificación JSON del diagrama y el backend del tutor de IA.",
          },
        },
        {
          type: "p",
          text: {
            en: "The builder is a React app on React Flow. Each number in the drawing is something it does.",
            es: "El constructor es una app en React sobre React Flow. Cada número del dibujo es algo que hace.",
          },
        },
        {
          type: "custom",
          component: "BuilderWireframe",
          span: "wide",
          data: { notes },
          caption: {
            en: "The builder, as an annotated wireframe: a drawing, not a capture (the code is private).",
            es: "El constructor, como wireframe anotado: un dibujo, no una captura (el código es privado).",
          },
          text: {
            en: notes.map((n) => `${n.name.en}. ${n.text.en}`),
            es: notes.map((n) => `${n.name.es}. ${n.text.es}`),
          },
        },
      ],
    },
    {
      heading: {
        en: "Asking a model for a shape",
        es: "Pedirle una forma al modelo",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "A generated flowchart has to open in the editor just like a hand-made one. So I ask the model for a shape, not for prose: with OpenAI's structured outputs, the answer always arrives the way the editor expects.",
            es: "Un diagrama generado tiene que abrirse en el editor igual que uno hecho a mano. Por eso al modelo le pido una forma, no un texto: con las salidas estructuradas de OpenAI, la respuesta siempre llega como el editor la espera.",
          },
        },
        {
          type: "p",
          text: {
            en: "The AI tutor works from the same flowcharts: it takes the student through one step at a time, marks each answer correct, partly correct or incorrect and says what was missing. I chained its prompts in small modules.",
            es: "El tutor de IA trabaja con esos mismos diagramas: lleva al estudiante paso a paso, marca cada respuesta como correcta, parcialmente correcta o incorrecta y dice qué faltó. Encadené sus prompts en módulos pequeños.",
          },
        },
      ],
    },
    {
      heading: {
        en: "The flowchart is the contract",
        es: "El diagrama es el contrato",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "I agreed on the data before the screens. The flowchart is a directed acyclic graph in JSON, with its specification in writing: the builder produces it, and the platform and the bots read it. The bots run on FastAPI and carry study content for exams such as the MCAT and the USMLE.",
            es: "Acordé los datos antes que las pantallas. El diagrama es un grafo dirigido acíclico en JSON, con su especificación por escrito: el constructor lo produce, y la plataforma y los bots lo leen. Los bots corren sobre FastAPI y llevan contenido de estudio para exámenes como el MCAT y el USMLE.",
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

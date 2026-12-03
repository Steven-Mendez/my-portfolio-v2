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
      en: "I keep the nodes in topological order, which lets the editor highlight everything that comes after a step.",
      es: "Los nodos se guardan en orden topológico, y gracias a eso el editor puede resaltar todo lo que viene después de un paso.",
    },
  },
  {
    name: {
      en: "More than one way to arrange it",
      es: "Más de una forma de acomodarlo",
    },
    text: {
      en: "No layout suits every graph. Dagre, a grid and one column per subgraph sit behind the same interface, and the author switches between them. That was less work for me than hunting for the one layout that fits them all.",
      es: "Ninguna distribución sirve para todos los grafos. Dagre, una cuadrícula y una columna por subgrafo comparten la misma interfaz, y el autor cambia entre ellas. Me salió más fácil que buscar la que sirviera para todos.",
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
    en: "MILRD AI teaches medicine with flowcharts, and the people who write the lessons used to draw them outside the platform. I built the editor that now lives inside it, so authors can draw a flowchart right there or ask the AI to generate one. Those same flowcharts then reach students through Telegram bots.",
    es: "MILRD AI enseña medicina con diagramas de flujo, y quienes escriben las lecciones antes los dibujaban fuera de la plataforma. Yo hice el editor que ahora vive adentro, para que los autores dibujen un diagrama ahí mismo o le pidan a la IA que lo genere. Después esos mismos diagramas les llegan a los estudiantes por bots de Telegram.",
  },
  pageTitle: {
    en: "Lesson Graph, a React Flow editor with AI generation",
    es: "Grafo de Lecciones, un editor en React Flow con generación por IA",
  },
  description: {
    en: "How I built a study-flowchart editor for MILRD AI's virtual training platform, with React Flow, layouts you can swap, AI generation with FastAPI and OpenAI, and an AI tutor in Django.",
    es: "Cómo hice un editor de diagramas de estudio para la plataforma de entrenamiento virtual de MILRD AI, con React Flow, distribuciones que se pueden cambiar, generación por IA con FastAPI y OpenAI, y un tutor de IA en Django.",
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
        en: "From a generic chatbot to a map",
        es: "De un chatbot genérico a un mapa",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "Before this, the tutors had a generic chatbot, and it was very basic. At the time, models could only keep a small amount of text in mind at once (their context window), and they weren't as good as today's. So getting useful answers meant carefully writing the instructions the model gets (prompt engineering) and choosing exactly what information to give it (context engineering). It wasn't optional.",
            es: "Antes de esto, los tutores tenían un chatbot genérico, y era muy básico. En ese momento los modelos solo podían tener en cuenta poco texto a la vez (su ventana de contexto) y no eran tan buenos como los de hoy. Así que para sacar respuestas útiles había que escribir con mucho cuidado las instrucciones que recibe el modelo (prompt engineering) y elegir exactamente qué información darle (context engineering). No era opcional.",
          },
        },
        {
          type: "p",
          text: {
            en: "The tutors also wanted to shape their own lessons. They wanted the bot to behave a certain way when something happens, to refuse certain kinds of questions, basically \"when A happens, do X\". A generic chatbot couldn't give them that, and that's the problem the flowchart editor solves.",
            es: 'Además, los tutores querían personalizar sus lecciones. Querían que el bot se comportara de cierta forma cuando pasara algo, que se negara a responder ciertos tipos de preguntas, en el fondo "cuando pase A, haz X". Un chatbot genérico no les daba eso, y ese es el problema que resuelve el editor de diagramas.',
          },
        },
        {
          type: "p",
          text: {
            en: "With the editor, a medical topic at MILRD AI becomes a chain of steps. Each step leads to the next, a bit like a recipe, and the student learns the topic by walking through it in order.",
            es: "Con el editor, un tema de medicina en MILRD AI se vuelve una cadena de pasos. Cada paso lleva al siguiente, un poco como una receta, y el estudiante aprende el tema recorriéndola en orden.",
          },
        },
        {
          type: "p",
          text: {
            en: "Since I can't show real course content, here's the same idea on a made-up flowchart about making tea. You can walk it with the buttons or the arrow keys.",
            es: "Como no puedo mostrar contenido real de los cursos, aquí va la misma idea en un diagrama inventado sobre cómo preparar té. Lo puedes recorrer con los botones o con las flechas del teclado.",
          },
        },
        {
          type: "custom",
          component: "WalkPath",
          span: "wide",
          caption: {
            en: "A flowchart, one step at a time. It's just an example, so the steps are about tea and not course content.",
            es: "Un diagrama, paso a paso. Es solo un ejemplo, así que los pasos son sobre té y no contenido de un curso.",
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
            en: "The virtual training platform is the company's main product, and a larger team built it. My part, from start to finish, was the builder that lives inside it, where a flowchart is drawn by hand or generated with AI. I also wrote the flowchart's JSON specification, which I'll come back to, and the backend of the AI tutor.",
            es: "La plataforma de entrenamiento virtual es el producto principal de la empresa, y la hizo un equipo más grande. Lo mío, de principio a fin, fue el constructor que vive dentro, donde un diagrama se dibuja a mano o se genera con IA. También escribí la especificación JSON del diagrama, de la que hablo más abajo, y el backend del tutor de IA.",
          },
        },
        {
          type: "p",
          text: {
            en: "The builder is a React app on React Flow, a library for drawing boxes and arrows you can drag around. I can't show screenshots, so here's a drawing of it, where each number points to something it does.",
            es: "El constructor es una app en React sobre React Flow, una librería para dibujar cajas y flechas que se pueden arrastrar. No puedo mostrar capturas, así que aquí va un dibujo, donde cada número señala algo que hace.",
          },
        },
        {
          type: "custom",
          component: "BuilderWireframe",
          span: "wide",
          data: { notes },
          caption: {
            en: "The builder as an annotated wireframe. It's a drawing and not a capture, because the code is private.",
            es: "El constructor como wireframe anotado. Es un dibujo y no una captura, porque el código es privado.",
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
        en: "Asking the AI for a form, not an essay",
        es: "Pedirle a la IA un formulario, no un ensayo",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "A flowchart the AI generates has to open in the editor just like one drawn by hand, so the author can keep working on it. Language models love to answer with prose, though, and the editor can't do anything with a paragraph.",
            es: "Un diagrama que genera la IA tiene que abrirse en el editor igual que uno dibujado a mano, para que el autor pueda seguir trabajando en él. Pero a los modelos de lenguaje les encanta contestar con párrafos, y el editor no puede hacer nada con un párrafo.",
          },
        },
        {
          type: "p",
          text: {
            en: "So I ask for a form instead of an essay. With OpenAI's structured outputs, I hand the model the exact shape I need, like a form with fixed fields, and the answer always arrives the way the editor expects.",
            es: "Por eso le pido un formulario en vez de un ensayo. Con las salidas estructuradas de OpenAI, le paso al modelo la forma exacta que necesito, como un formulario con campos fijos, y la respuesta siempre llega como el editor la espera.",
          },
        },
        {
          type: "p",
          text: {
            en: "The AI tutor works from those same flowcharts. It takes the student through one step at a time, marks each answer as correct, partly correct or incorrect, and explains what was missing. I chained its prompts (the instructions it gets) in small modules.",
            es: "El tutor de IA trabaja con esos mismos diagramas. Lleva al estudiante paso a paso, marca cada respuesta como correcta, parcialmente correcta o incorrecta, y le explica qué faltó. Encadené sus prompts (las instrucciones que recibe) en módulos pequeños.",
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
            en: "Before designing any screen, I settled what a flowchart looks like as data. Technically it's a directed acyclic graph in JSON, which just means boxes joined by arrows that only point forward, so you can never walk in a circle. I wrote its specification down, so it works as a contract between every piece that uses it.",
            es: "Antes de diseñar cualquier pantalla, definí cómo se ve un diagrama como datos. Técnicamente es un grafo dirigido acíclico en JSON, que solo quiere decir cajas unidas por flechas que siempre apuntan hacia adelante, así que nunca puedes caminar en círculo. Escribí su especificación, y funciona como un contrato entre todas las piezas que lo usan.",
          },
        },
        {
          type: "p",
          text: {
            en: "The builder produces flowcharts, and the platform and the bots read them. They all speak the same format, and that's what lets one flowchart serve the editor, the tutor and the bots. The bots run on FastAPI and carry study content for exams such as the MCAT and the USMLE.",
            es: "El constructor produce los diagramas, y la plataforma y los bots los leen. Todos hablan el mismo formato, y eso es lo que permite que un mismo diagrama sirva para el editor, el tutor y los bots. Los bots corren sobre FastAPI y llevan contenido de estudio para exámenes como el MCAT y el USMLE.",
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
                en: "The editor, with its canvas, nodes and connections.",
                es: "El editor, con su lienzo, sus nodos y sus conexiones.",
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

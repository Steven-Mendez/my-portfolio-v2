import type { Writeup } from "./types"

export const benchmarkStudio: Writeup = {
  // Client work for MILRD AI: the code is private, so no screens and no code.
  // The cover is "the run board" (an illustrative drawing, `custom/benchmark-studio/Hero.astro`).
  // The first diagram, the wireframe of the interface (`design/client-work/`),
  // is the tile picture on the home page.
  slug: "benchmark-studio",
  lead: {
    en: "MILRD AI had a benchmark for AI agents that use a computer, but only an engineer at a terminal could run it, and only a programmer could add tasks to it. They hired me to build a web platform around it that the whole team could use. Now the team runs it on AWS from a web page and creates new tasks just by describing them.",
    es: "MILRD AI tenía un benchmark para agentes de IA que usan una computadora, pero solo lo podía correr un ingeniero desde una terminal, y solo alguien que programara podía agregarle tareas. Me contrataron para hacerle una plataforma web que pudiera usar todo el equipo. Ahora el equipo lo corre en AWS desde una página web y crea tareas nuevas con solo describirlas.",
  },
  pageTitle: {
    en: "Benchmark Studio: Computer-Use Benchmark on AWS",
    es: "Estudio de Benchmarks: benchmark de computer-use en AWS",
  },
  description: {
    en: "How I built an internal platform for MILRD AI to run a computer-use benchmark on AWS and author its tasks, with FastAPI, React, isolated workers, a cost broker and Terraform.",
    es: "Cómo construí una plataforma interna de MILRD AI para correr un benchmark de computer-use en AWS y crear sus tareas, con FastAPI, React, workers aislados, un broker de costo y Terraform.",
  },
  role: {
    en: "Full-stack and AI engineer, direct contract",
    es: "Ingeniero full stack e IA, contrato directo",
  },
  mood: { opening: "ink" },
  published: "2026-12-02",
  updated: "2026-12",
  chapters: [
    {
      heading: {
        en: "A test only an engineer could run",
        es: "Una prueba que solo un ingeniero podía correr",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "A benchmark is a fixed set of tests, like an exam that every AI model sits so you can compare them fairly. This one tests computer-use agents, AI models that operate a computer the way a person would, with a mouse and keyboard. It gives the agent a real desktop and a job (fill in a spreadsheet, fix a document, change a setting) and then checks whether it got done. The problem was that running it meant cloning a repository and typing commands in a terminal.",
            es: "Un benchmark es un conjunto fijo de pruebas, como un examen que hacen todos los modelos de IA para poder compararlos de forma justa. Este pone a prueba agentes de computer-use, modelos de IA que manejan una computadora como lo haría una persona, con mouse y teclado. Le da al agente un escritorio real y un encargo (llenar una hoja de cálculo, corregir un documento, cambiar una configuración) y después revisa si quedó hecho. El problema era que para correrlo había que clonar un repositorio y escribir comandos en una terminal.",
          },
        },
        {
          type: "p",
          text: {
            en: "Writing a new task was even harder. Each task is two pieces of code, one that sets up the desktop and one that checks the result. But the person who knows what makes a good task is often not a programmer. That was the real problem to solve.",
            es: "Crear una tarea nueva era todavía más difícil. Cada tarea son dos piezas de código, una que prepara el escritorio y otra que revisa el resultado. Pero la persona que sabe qué hace buena a una tarea muchas veces no programa. Ese era el problema de fondo.",
          },
        },
      ],
    },
    {
      heading: { en: "Two jobs on one page", es: "Dos trabajos en una página" },
      blocks: [
        {
          type: "p",
          text: {
            en: "The first decision was about scope. I didn't touch the benchmark itself. Instead I put it behind a web page that does two things, one for each problem.",
            es: "La primera decisión fue de alcance. No toqué el benchmark en sí. Lo que hice fue ponerlo detrás de una página web que hace dos cosas, una por cada problema.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**Run it from the browser.** You pick the tasks and the model and press start, and the platform brings up the desktops on AWS and collects the results.",
              "**Write tasks without code.** You describe the task and upload its files, and the platform writes it, tests it and publishes it.",
            ],
            es: [
              "**Correrlo desde el navegador.** Eliges las tareas y el modelo, le das iniciar, y la plataforma levanta los escritorios en AWS y recoge los resultados.",
              "**Crear tareas sin programar.** Describes la tarea, subes sus archivos y la plataforma la escribe, la prueba y la publica.",
            ],
          },
        },
        {
          type: "diagram",
          src: "/work/benchmark-studio/wireframe",
          tone: "ink",
          wide: { width: 940, height: 560 },
          tall: { width: 940, height: 560 },
          alt: {
            en: "Wireframe of the task creator: a sidebar with runs, tasks, the task creator and new run; a conversation with the model and the files to send on the left; the file tree and the task's code in the middle; below, the checks a task must pass before the Publish button, and a budget meter at the top.",
            es: "Wireframe del creador de tareas: una barra lateral con corridas, tareas, el creador de tareas y nueva corrida; a la izquierda una conversación con el modelo y los archivos a enviar; en el centro el árbol de archivos y el código de la tarea; abajo, los controles que una tarea debe pasar antes del botón Publicar, y arriba un medidor de presupuesto.",
          },
          caption: {
            en: "The task creator as a wireframe. The product is internal, so this is a drawing and not a capture.",
            es: "El creador de tareas en wireframe. Como el producto es interno, esto es un dibujo y no una captura.",
          },
        },
      ],
    },
    {
      heading: {
        en: "A task that writes itself",
        es: "Una tarea que se escribe sola",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "If anyone can create a task, someone has to make sure it works before the team relies on it. So a new task goes through four stages by itself, and before it's published a real agent attempts it. A task that fails that attempt doesn't get published.",
            es: "Si cualquiera puede crear una tarea, alguien tiene que asegurarse de que funcione antes de que el equipo confíe en ella. Por eso una tarea nueva pasa sola por cuatro etapas, y antes de publicarse un agente real la intenta resolver. La tarea que falla ese intento no se publica.",
          },
        },
        {
          type: "custom",
          component: "TaskLife",
          span: "wide",
          caption: {
            en: "The life of a new task, in four stages. The three tasks are illustrative, not real results.",
            es: "La vida de una tarea nueva, en cuatro etapas. Las tres tareas son ilustrativas, no resultados reales.",
          },
          text: {
            en: [
              "The author uploads the starting files and what a correct result looks like.",
              "A model writes the task and its tests from that material.",
              "A real agent attempts it on a fresh desktop, inside an isolated worker.",
              "If it passes every check, it publishes itself.",
            ],
            es: [
              "El autor sube los archivos de partida y cómo se ve un resultado correcto.",
              "Un modelo escribe la tarea y sus pruebas con ese material.",
              "Un agente real la intenta en un escritorio nuevo, dentro de un worker aislado.",
              "Si pasa todos los controles, se publica sola.",
            ],
          },
        },
        {
          type: "p",
          text: {
            en: "That left me with an awkward question. If a program grades the agent, who checks the program? A grader that accepts anything looks exactly like one that works, and you'd never notice. So I wrote tests that take a correct result, break it slightly (a spreadsheet cell, a CSV row, a paragraph, a PDF, an image, an app setting) and make sure the grader says no.",
            es: "Eso me dejó con una pregunta incómoda. Si un programa califica al agente, ¿quién revisa al programa? Un evaluador que acepta cualquier cosa se ve igualito a uno que funciona, y nunca te darías cuenta. Así que escribí pruebas que toman un resultado correcto, lo dañan un poco (una celda, una fila de CSV, un párrafo, un PDF, una imagen, un ajuste de una app) y se aseguran de que el evaluador lo rechace.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Keeping generated code safe and on budget",
        es: "Código generado, seguro y con presupuesto",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The first time a task written by a model runs, no person has read it yet. So I treat it like code from a stranger. It runs isolated from the rest of the system, in what's called a sandbox, a closed box where it can't touch anything else, until it has passed the checks.",
            es: "Cuando una tarea que escribió un modelo corre por primera vez, ninguna persona la ha leído todavía. Por eso la trato como código de un desconocido. Corre aislada del resto del sistema, en lo que se llama un sandbox, una caja cerrada donde no puede tocar nada más, hasta que pasa los controles.",
          },
        },
        {
          type: "p",
          text: {
            en: "The other risk was money. Every call to an AI model costs something, and an agent stuck in a loop can spend a lot without anyone noticing. So the workers never call the model directly. They go through a broker that works like a prepaid card, keeping each job within its budget.",
            es: "El otro riesgo era el dinero. Cada llamada a un modelo de IA cuesta, y un agente atrapado en un ciclo puede gastar mucho sin que nadie se dé cuenta. Por eso los workers nunca llaman al modelo directamente. Pasan por un broker que funciona como una tarjeta prepago y mantiene cada trabajo dentro de su presupuesto.",
          },
        },
      ],
    },
    {
      heading: { en: "One API in the middle", es: "Una API en el centro" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Behind it all there's one API in the middle, and anything slow or risky happens somewhere else. The web app only talks to the API. The API keeps its state in a small database and hands out two kinds of work, validating a new task and running the benchmark. Everything on AWS is declared in Terraform, which means the whole infrastructure is written down as code and can be rebuilt the same way every time. It's an internal tool, so I can't share more details, but it was a success. It was what the team needed and it met their expectations.",
            es: "Por detrás hay una sola API en el centro, y todo lo lento o riesgoso pasa en otro lado. La app web solo habla con la API. La API guarda su estado en una base de datos pequeña y reparte dos tipos de trabajo, validar una tarea nueva y correr el benchmark. Todo lo de AWS está declarado en Terraform, o sea, toda la infraestructura está escrita como código y se puede levantar igual cada vez. Es una herramienta interna, así que no puedo dar más detalles, pero fue un éxito. Era lo que el equipo necesitaba y cumplió con lo que esperaban.",
          },
        },
        {
          type: "diagram",
          src: "/work/benchmark-studio/architecture",
          wide: { width: 940, height: 480 },
          tall: { width: 468, height: 720 },
          alt: {
            en: "Architecture of the platform: the team's React web app reaches a FastAPI API over HTTPS on AWS, declared in Terraform. The API keeps its data in SQLite and starts two kinds of work: task validation in an isolated container and benchmark runs on EC2 desktops. Both reach the model API only through a cost broker that caps each call.",
            es: "Arquitectura de la plataforma: la app web en React del equipo llega por HTTPS a una API en FastAPI en AWS, declarado en Terraform. La API guarda sus datos en SQLite e inicia dos tipos de trabajo: la validación de tareas en un contenedor aislado y las corridas del benchmark en escritorios de EC2. Ambos llegan a la API del modelo solo a través de un broker de costo que limita cada llamada.",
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
              name: "Python · FastAPI",
              why: {
                en: "The API and the workers, in the same language as the benchmark.",
                es: "La API y los workers, en el mismo lenguaje que el benchmark.",
              },
            },
            {
              name: "SQLite",
              why: {
                en: "The platform's state, in one file with no database server to run.",
                es: "El estado de la plataforma, en un solo archivo y sin servidor de base de datos que mantener.",
              },
            },
            {
              name: "React · TypeScript",
              why: {
                en: "The web app the team uses.",
                es: "La app web que usa el equipo.",
              },
            },
            {
              name: "Docker",
              why: {
                en: "Isolation for the code a model generates.",
                es: "Aislamiento para el código que genera un modelo.",
              },
            },
            {
              name: "AWS",
              why: {
                en: "EC2 for the desktops, ECR for the images, CloudFront and Cognito in front.",
                es: "EC2 para los escritorios, ECR para las imágenes, CloudFront y Cognito al frente.",
              },
            },
            {
              name: "Terraform · Packer",
              why: {
                en: "The infrastructure and the machine image, declared and repeatable.",
                es: "La infraestructura y la imagen de máquina, declaradas y repetibles.",
              },
            },
            {
              name: "GitHub Actions",
              why: {
                en: "Deploys on every merge.",
                es: "Despliegues en cada merge.",
              },
            },
          ],
        },
      ],
    },
  ],
}

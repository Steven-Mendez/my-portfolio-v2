import type { Writeup } from "./types"

export const benchmarkStudio: Writeup = {
  // Client work for MILRD AI: the code is private, so no screens and no code.
  // The cover is "the run board" (an illustrative drawing, `custom/benchmark-studio/Hero.astro`).
  // The first diagram, the wireframe of the interface (`design/client-work/`),
  // is the tile picture on the home page.
  slug: "benchmark-studio",
  lead: {
    en: "MILRD AI had a benchmark for agents that use a computer, but only an engineer with a terminal could run it. They hired me to build a web platform around it. Now the whole team runs it on AWS and creates new tasks just by describing them.",
    es: "MILRD AI tenía un benchmark para agentes que usan una computadora, pero solo lo podía correr un ingeniero desde una terminal. Me contrataron para hacerle una plataforma web. Ahora todo el equipo lo corre en AWS y crea tareas nuevas con solo describirlas.",
  },
  pageTitle: {
    en: "Benchmark Studio: Computer-Use Benchmark on AWS",
    es: "Estudio de Benchmarks: benchmark de computer-use en AWS",
  },
  description: {
    en: "How I built an internal platform for MILRD AI to run a computer-use benchmark on AWS and author its tasks: FastAPI, React, isolated workers, a cost broker and Terraform.",
    es: "Cómo construí una plataforma interna de MILRD AI para correr un benchmark de computer-use en AWS y crear sus tareas: FastAPI, React, workers aislados, un broker de costo y Terraform.",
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
        en: "A benchmark behind a terminal",
        es: "Un benchmark detrás de una terminal",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The benchmark gives an AI agent a real desktop and a job (fill in a spreadsheet, fix a document, change a setting) and then checks whether it got done. Running it took a repository and a terminal.",
            es: "El benchmark le da a un agente de IA un escritorio real y un encargo (llenar una hoja de cálculo, corregir un documento, cambiar una configuración) y después revisa si quedó hecho. Para correrlo hacían falta un repositorio y una terminal.",
          },
        },
        {
          type: "p",
          text: {
            en: "Writing a new task was worse. A task is two pieces of code, one that prepares the desktop and one that checks the result, and the person who knows what a good task looks like is often not a programmer.",
            es: "Crear una tarea nueva era peor. Una tarea son dos piezas de código, una que prepara el escritorio y otra que revisa el resultado, y quien sabe cómo es una buena tarea muchas veces no programa.",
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
            en: "The benchmark itself stayed as it was. I put it behind a web page that does two things.",
            es: "El benchmark quedó como estaba. Lo puse detrás de una página web que hace dos cosas.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**Run it from the browser.** You pick the tasks and the model and press start; the platform brings up the desktops on AWS and collects the results.",
              "**Write tasks without code.** You describe the task and upload its files, and the platform writes it, tests it and publishes it.",
            ],
            es: [
              "**Correrlo desde el navegador.** Eliges las tareas y el modelo y le das iniciar; la plataforma levanta los escritorios en AWS y recoge los resultados.",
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
            en: "The task creator, as a wireframe. The product is internal, so this is a drawing, not a capture.",
            es: "El creador de tareas, como wireframe. El producto es interno: es un dibujo, no una captura.",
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
            en: "A new task goes through four stages on its own, and a real agent attempts it before it's published.",
            es: "Una tarea nueva recorre sola cuatro etapas, y un agente real la intenta antes de que se publique.",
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
            en: "That leaves an awkward question: who checks the checker? A grader that accepts anything looks exactly like one that works. So I wrote tests that take a correct result, break it slightly (a spreadsheet cell, a CSV row, a paragraph, a PDF, an image, an app setting) and confirm the grader says no.",
            es: "Queda una pregunta incómoda: ¿quién revisa al que revisa? Un evaluador que acepta cualquier cosa se ve igual que uno que funciona. Escribí pruebas que toman un resultado correcto, lo dañan un poco (una celda, una fila de CSV, un párrafo, un PDF, una imagen, un ajuste de una app) y confirman que el evaluador lo rechaza.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Generated code on a budget",
        es: "Código generado, con presupuesto",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The first time a model-written task runs, nobody has read it. I treat it like a stranger's code: it runs isolated from the rest of the system until it has passed the checks.",
            es: "Cuando la tarea que escribió un modelo corre por primera vez, nadie la ha leído. La trato como código de un desconocido: corre aislada del resto del sistema hasta que pasa los controles.",
          },
        },
        {
          type: "p",
          text: {
            en: "The other worry is money: an agent stuck in a loop can spend a lot without anyone noticing. Workers never call the model directly; they go through a broker that keeps each job inside its budget.",
            es: "Lo otro es el dinero: un agente atrapado en un ciclo puede gastar mucho sin que nadie lo note. Los workers nunca llaman al modelo directamente; pasan por un broker que mantiene cada trabajo dentro de su presupuesto.",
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
            en: "There's one API in the middle, and everything slow or risky happens somewhere else. The web app only talks to the API; the API keeps its state in a small database and hands out two kinds of work: validating a new task and running the benchmark. Everything on AWS is declared in Terraform.",
            es: "Hay una sola API en el centro, y lo lento o riesgoso ocurre en otro lado. La app web solo habla con la API; la API guarda su estado en una base de datos pequeña y reparte dos tipos de trabajo: validar una tarea nueva y correr el benchmark. Todo lo de AWS está declarado en Terraform.",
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
                en: "The platform's state: one file, no database server to run.",
                es: "El estado de la plataforma: un archivo, sin servidor de base de datos que mantener.",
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

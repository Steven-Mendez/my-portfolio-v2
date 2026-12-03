import type { Writeup } from "./types"

export const benchmarkStudio: Writeup = {
  // Client work for MILRD AI: the code is private, so no screens and no code.
  // The cover is "the run board" (an illustrative drawing, `custom/benchmark-studio/Hero.astro`).
  // The first diagram, the wireframe of the interface (`design/client-work/`),
  // is the tile picture on the home page.
  slug: "benchmark-studio",
  lead: {
    en: "Running MILRD AI's tests of computer-using agents took a terminal and an engineer. I built the web platform that lets the whole team run them on AWS, and write new ones just by describing them.",
    es: "Correr las pruebas de MILRD AI para agentes que usan una computadora requería una terminal y un ingeniero. Construí la plataforma web con la que todo el equipo las corre en AWS y escribe pruebas nuevas con solo describirlas.",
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
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "A computer-use benchmark gives an AI agent a real desktop and a job: fill in this spreadsheet, fix this document, change this setting. Then it checks whether the job got done. At MILRD, running it meant a repository and a terminal, so only the engineers could.",
            es: "Un benchmark de computer-use le da a un agente de IA un escritorio real y un encargo: llenar esta hoja de cálculo, corregir este documento, cambiar esta configuración. Después revisa si el encargo quedó hecho. En MILRD, correrlo significaba un repositorio y una terminal, así que solo los ingenieros podían.",
          },
        },
        {
          type: "p",
          text: {
            en: "Writing a new task was worse. A task is two pieces of code, one that prepares the desktop and one that checks the result, and the person who knows what a good task looks like is often not a programmer.",
            es: "Escribir una tarea nueva era peor. Una tarea son dos piezas de código, una que prepara el escritorio y otra que revisa el resultado, y quien sabe cómo se ve una buena tarea muchas veces no programa.",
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
            en: "I built the web platform for MILRD AI, on a direct contract. The benchmark itself didn't change: I put it behind a web page, and the page does two things:",
            es: "Construí la plataforma web para MILRD AI, con un contrato directo. El benchmark en sí no cambió: lo puse detrás de una página web, y la página hace dos cosas:",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**Run it from the browser.** Pick the tasks and the model, and press start. The platform brings up the desktops on AWS and collects the results.",
              "**Write tasks without code.** Describe the task and upload its files. The platform writes it, tests it and publishes it.",
            ],
            es: [
              "**Correrlo desde el navegador.** Eliges las tareas y el modelo, y le das iniciar. La plataforma levanta los escritorios en AWS y recoge los resultados.",
              "**Escribir tareas sin código.** Describes la tarea y subes sus archivos. La plataforma la escribe, la prueba y la publica.",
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
            en: "The task creator, as a wireframe. The product is internal and its code is private, so this is a drawing of the layout, not a capture.",
            es: "El creador de tareas, como wireframe. El producto es interno y su código es privado, así que esto es un dibujo de la disposición, no una captura.",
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
            en: "**A task without a programmer.** I turned writing a task into a path that a new task walks on its own: four stages, and a real agent tries it before it's published.",
            es: "**Una tarea sin programador.** Convertí escribir una tarea en un camino que una tarea nueva recorre sola: cuatro etapas, con un agente real que la intenta antes de publicarla.",
          },
        },
        {
          type: "custom",
          component: "TaskLife",
          span: "wide",
          caption: {
            en: "The life of a new task, in four stages. Three illustrative tasks, not real results.",
            es: "La vida de una tarea nueva, en cuatro etapas. Tres tareas ilustrativas, no resultados reales.",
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
            en: "**Who checks the checker?** A grader that accepts anything looks just like one that works. So I wrote tests that take a correct result and break it slightly (a spreadsheet cell, a CSV row, a paragraph, a PDF, an image, an app setting) and confirm the grader says no.",
            es: "**¿Quién revisa al que revisa?** Un evaluador que acepta cualquier cosa se ve igual que uno que funciona. Así que escribí pruebas que toman un resultado correcto y lo dañan un poco (una celda, una fila de CSV, un párrafo, un PDF, una imagen, un ajuste de una app) y confirman que el evaluador diga que no.",
          },
        },
        {
          type: "p",
          text: {
            en: "**Code nobody has read, and a loop that spends money.** No person has reviewed the task a model writes yet, so I run it isolated from the rest of the system. And an agent in a loop can spend a lot without anyone noticing, so workers never call the model directly: a broker keeps each job inside its budget.",
            es: "**Código que nadie ha leído, y un ciclo que gasta dinero.** Ninguna persona ha revisado todavía la tarea que escribe un modelo, así que la corro aislada del resto del sistema. Y un agente en un ciclo puede gastar mucho sin que nadie lo note, así que los workers nunca llaman al modelo directamente: un broker mantiene cada trabajo dentro de su presupuesto.",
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
            en: "I put one API in the middle, and everything slow or risky happens somewhere else. The web app only talks to the API, which keeps its state in a small database and hands out two kinds of work: validating a new task and running the benchmark. Everything on AWS is declared in Terraform.",
            es: "Puse una API en el centro, y todo lo lento o riesgoso ocurre en otro lado. La app web solo habla con la API, que guarda su estado en una base de datos pequeña y reparte dos tipos de trabajo: validar una tarea nueva y correr el benchmark. Todo lo de AWS está declarado en Terraform.",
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
      heading: { en: "What I learned", es: "Lo que aprendí" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "**Test the grader before trusting the score.** A benchmark number says nothing if the check behind it lets wrong answers through.",
              "**Treat generated code as a stranger's code.** It runs apart and on a budget until it has passed the checks.",
              "**The interface decides who can use a tool.** The benchmark didn't change. Putting it behind a web page is what opened it to the rest of the team.",
            ],
            es: [
              "**Probar al evaluador antes de confiar en la nota.** El número de un benchmark no dice nada si el control que hay detrás deja pasar respuestas malas.",
              "**Tratar el código generado como código ajeno.** Corre aparte y con presupuesto hasta que pase los controles.",
              "**La interfaz decide quién puede usar una herramienta.** El benchmark no cambió. Ponerlo detrás de una página web fue lo que lo abrió al resto del equipo.",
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
                es: "El estado de la plataforma: un archivo, sin servidor de base de datos que operar.",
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

import type { Writeup } from "./types"
import cover from "@/assets/work/vidlog/cover.jpg"

export const vidlog: Writeup = {
  // Client work for MILRD AI: the code is private, so no screens and no code.
  // The cover frame holds a drawing (`custom/vidlog/Hero.astro`) and the
  // cloud figure is a drawing too; the wireframe comes from
  // `design/client-work/`. `cover` is the tile picture of the home page
  // (`design/vidlog/make-cover.mjs`).
  slug: "vidlog",
  cover: {
    image: cover,
    alt: {
      en: "Illustration of a recording as a timeline: frames of video, a keyboard track and a mouse track with red marks, and a playhead.",
      es: "Ilustración de una grabación como línea de tiempo: cuadros de video, una pista de teclado y una de mouse con marcas rojas, y un cabezal.",
    },
  },
  mood: { opening: "navy" },
  lead: {
    en: "A model that learns to play a video game needs to watch people play, and to know what they pressed at every moment. For MILRD AI I built Vidlog, the system that collects that: a desktop app that records the game together with the player's inputs, and the cloud behind it.",
    es: "Un modelo que aprende a jugar un videojuego necesita ver jugar a personas y saber qué presionaron en cada momento. Para MILRD AI construí Vidlog, el sistema que recoge eso: una app de escritorio que graba la partida junto con las entradas del jugador, y la nube que hay detrás.",
  },
  pageTitle: {
    en: "Vidlog: Electron App and FastAPI on AWS",
    es: "Vidlog: app en Electron y FastAPI en AWS",
  },
  description: {
    en: "How I built Vidlog for MILRD AI, a system that records gameplay with the player's inputs for machine-learning data: an Electron desktop app, a persistent upload queue to S3 and a FastAPI backend with SQS.",
    es: "Cómo construí Vidlog para MILRD AI, un sistema que graba partidas con las entradas del jugador para datos de machine learning: una app de escritorio en Electron, una cola de subida persistente a S3 y un backend en FastAPI con SQS.",
  },
  role: {
    en: "Full-stack and AI engineer, direct contract",
    es: "Ingeniero full stack e IA, contrato directo",
  },
  published: "2026-12-02",
  updated: "2026-12",
  chapters: [
    {
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "A recording is two things in step: the video of the game and every key press and mouse movement. One without the other is no use as training data.",
            es: "Una grabación son dos cosas sincronizadas: el video del juego y cada tecla y movimiento del mouse. Una sin la otra no sirve como dato de entrenamiento.",
          },
        },
        {
          type: "p",
          text: {
            en: "And both have to be collected from the players' own computers: a large file, a connection that can drop and a game that must not be disturbed.",
            es: "Y las dos hay que recogerlas desde las computadoras de los propios jugadores: un archivo grande, una conexión que se puede caer y una partida que no se debe estorbar.",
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
            en: "Client work for MILRD AI, on a direct contract. I built Vidlog, and the code is private:",
            es: "Trabajo para un cliente, MILRD AI, con un contrato directo. Construí Vidlog, y el código es privado:",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The app.** The player installs it, signs in and records a session. It uploads the recording in the background, even if the connection drops.",
              "**The backend.** It stores the recording, analyses it and leaves it ready to be used as data.",
            ],
            es: [
              "**La app.** El jugador la instala, inicia sesión y graba una partida. Sube la grabación en segundo plano, aunque se caiga la conexión.",
              "**El backend.** Guarda la grabación, la analiza y la deja lista para usarse como dato.",
            ],
          },
        },
        {
          type: "diagram",
          src: "/work/vidlog/wireframe",
          tone: "ink",
          wide: { width: 940, height: 560 },
          tall: { width: 940, height: 560 },
          alt: {
            en: "Wireframe of the desktop app while recording: a sidebar with record, sessions, upload queue, account and settings; the game preview with a timer and pause and stop buttons; under it the player's keys and mouse in step with the video; on the right the upload queue with one session uploaded, one uploading, one waiting and one retrying.",
            es: "Wireframe de la app de escritorio mientras graba: una barra lateral con grabar, sesiones, cola de subida, cuenta y ajustes; la vista previa del juego con un cronómetro y botones de pausar y detener; debajo, las teclas y el mouse del jugador sincronizados con el video; a la derecha la cola de subida con una sesión subida, una subiendo, una en espera y una reintentando.",
          },
          caption: {
            en: "The desktop app while recording, as a wireframe: a drawing of the layout, not a capture.",
            es: "La app de escritorio mientras graba, como wireframe: un dibujo de la disposición, no una captura del producto.",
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
            en: "**Someone else's computer.** The app runs in the middle of a player's game, so it has to stay out of the way and never lose a recording. The first version was written in Python with PySide6. I rewrote it in Electron, React and TypeScript, and now one codebase builds for Windows, macOS and Linux.",
            es: "**La computadora de otra persona.** La app corre en medio de la partida de un jugador, así que tiene que estorbar poco y no perder nunca una grabación. La primera versión estaba escrita en Python con PySide6. La reescribí en Electron, React y TypeScript, y ahora un solo código compila para Windows, macOS y Linux.",
          },
        },
        {
          type: "p",
          text: {
            en: "**Uploads that survive.** A session is a large file, and a player may close the app or lose the connection halfway. So a finished recording goes into a queue saved on disk, and closing the app only pauses it. In the background the queue sends each session in order, retries when the connection drops and shows where each one stands.",
            es: "**Subidas que sobreviven.** Una partida es un archivo grande, y el jugador puede cerrar la app o quedarse sin conexión a la mitad. Por eso una grabación terminada entra en una cola guardada en disco, y cerrar la app solo la pausa. En segundo plano la cola envía cada partida en orden, reintenta si se cae la conexión y muestra en qué va cada una.",
          },
        },
        {
          type: "p",
          text: {
            en: "**Updates nobody has to install.** The app asks its own update server for new versions and installs them by itself. It reached version 1.4.18 that way.",
            es: "**Actualizaciones que nadie tiene que instalar.** La app le pregunta a su propio servidor si hay versiones nuevas y las instala sola. Así llegó a la versión 1.4.18.",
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
            en: "The video never goes through the API. It travels straight from the app to storage, and the API only answers small requests. Analysing a video takes far longer than a web request should, so the API puts a job on a queue and answers at once. A worker picks it up, reads the video and measures things like how long the player stood idle.",
            es: "El video nunca pasa por la API. Va directo de la app al almacenamiento, y la API solo atiende peticiones pequeñas. Analizar un video toma mucho más de lo que debe tardar una petición web, así que la API pone un trabajo en una cola y responde de inmediato. Un worker lo toma, lee el video y mide cosas como cuánto tiempo estuvo quieto el jugador.",
          },
        },
        {
          type: "custom",
          component: "Pipeline",
          span: "wide",
          tone: "ink",
          caption: {
            en: "The cloud as bands of ink: the wide one is the video, straight to storage; the thin one is everything else. A drawing of how the pieces connect, not a capture.",
            es: "La nube como bandas de tinta: la ancha es el video, directo al almacenamiento; la delgada es todo lo demás. Un dibujo de cómo se conectan las piezas, no una captura.",
          },
          text: {
            en: [
              "Heavy: the recording. Upload queue, the video goes straight to storage, recordings in S3.",
              "Light: everything else. Desktop app, small requests, API with FastAPI and PostgreSQL, puts a job, analysis jobs in SQS, takes the job, analysis worker that reads the video from S3.",
            ],
            es: [
              "Pesado: la grabación. Cola de subida, el video va directo al almacenamiento, grabaciones en S3.",
              "Ligero: todo lo demás. App de escritorio, peticiones pequeñas, API con FastAPI y PostgreSQL, pone un trabajo, trabajos de análisis en SQS, toma el trabajo, worker de análisis que lee el video de S3.",
            ],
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
              "**Assume the upload will be interrupted.** With the queue on disk, closing the app stopped being a lost recording and became a pause.",
              "**Keep large files away from the API.** Sending the video straight to storage left the API small and fast.",
              "**A desktop app has to update itself.** Without that, every fix depends on each player installing it.",
            ],
            es: [
              "**Dar por hecho que la subida se va a interrumpir.** Con la cola en disco, cerrar la app dejó de ser una grabación perdida y pasó a ser una pausa.",
              "**Mantener los archivos grandes lejos de la API.** Enviar el video directo al almacenamiento dejó a la API pequeña y rápida.",
              "**Una app de escritorio tiene que actualizarse sola.** Sin eso, cada corrección depende de que cada jugador la instale.",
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
              name: "Electron · React · TypeScript",
              why: {
                en: "The desktop app, one codebase for three operating systems.",
                es: "La app de escritorio, un solo código para tres sistemas operativos.",
              },
            },
            {
              name: "Drizzle ORM",
              why: {
                en: "The app's local data, among it the upload queue.",
                es: "Los datos locales de la app, entre ellos la cola de subida.",
              },
            },
            {
              name: "Clerk",
              why: {
                en: "Sign-in, with the OAuth flow started from the desktop.",
                es: "El acceso, con el flujo OAuth iniciado desde el escritorio.",
              },
            },
            {
              name: "Python · FastAPI",
              why: { en: "The API.", es: "La API." },
            },
            {
              name: "PostgreSQL",
              why: {
                en: "Players, sessions and the results of the analysis.",
                es: "Jugadores, sesiones y los resultados del análisis.",
              },
            },
            {
              name: "AWS S3",
              why: { en: "The recordings.", es: "Las grabaciones." },
            },
            {
              name: "SQS",
              why: {
                en: "The queue between the API and the analysis worker.",
                es: "La cola entre la API y el worker de análisis.",
              },
            },
          ],
        },
      ],
    },
  ],
}

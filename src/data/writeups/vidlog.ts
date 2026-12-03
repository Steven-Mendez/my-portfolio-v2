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
    en: "For a model to learn to play a video game, it has to watch people play and know what they pressed at every moment. To get that data I built Vidlog for MILRD AI: a desktop app that records the game along with everything the player presses, and the backend that receives it.",
    es: "Para que un modelo aprenda a jugar un videojuego tiene que ver a gente jugando y saber qué presionó en cada momento. Para conseguir esos datos hice Vidlog para MILRD AI: una app de escritorio que graba la partida junto con todo lo que presiona el jugador, y el backend que la recibe.",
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
      heading: {
        en: "Video is only half the data",
        es: "El video es solo la mitad",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "A recording is two things in step: the video of the game, and every key press and mouse movement. One without the other is no use for training.",
            es: "Una grabación son dos cosas sincronizadas: el video del juego y cada tecla y movimiento del mouse. Una sin la otra no sirve para entrenar.",
          },
        },
        {
          type: "p",
          text: {
            en: "And it all gets recorded on each player's own computer: a large file, a connection that can drop and a game I mustn't get in the way of.",
            es: "Y todo se graba en la computadora de cada jugador: un archivo grande, una conexión que se puede caer y una partida que no hay que estorbar.",
          },
        },
      ],
    },
    {
      heading: { en: "An app and a backend", es: "Una app y un backend" },
      blocks: [
        {
          type: "p",
          text: {
            en: "I built both halves. The player installs the app, signs in and records a session; the app uploads it in the background, even if the connection drops. The backend stores it, analyses it and leaves it ready to use as data. It's client work, and the code is private.",
            es: "Hice las dos mitades. El jugador instala la app, inicia sesión y graba su partida; la app la sube en segundo plano, aunque se caiga la conexión. El backend la guarda, la analiza y la deja lista para usarse como dato. Es trabajo para un cliente y el código es privado.",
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
            en: "The desktop app while recording, as a wireframe: a drawing, not a capture.",
            es: "La app de escritorio mientras graba, como wireframe: un dibujo, no una captura.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Rewriting it in Electron",
        es: "Reescribirla en Electron",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "I wrote the first version in Python with PySide6. I rewrote it in Electron, React and TypeScript, and now one codebase builds for Windows, macOS and Linux.",
            es: "La primera versión la escribí en Python con PySide6. La reescribí en Electron, React y TypeScript, y ahora un solo código compila para Windows, macOS y Linux.",
          },
        },
        {
          type: "p",
          text: {
            en: "It also updates itself: it checks its own update server and installs the new version without the player doing anything. That's how it got to 1.4.18. Without that, every fix would wait for each player to install it.",
            es: "Además se actualiza sola: consulta su propio servidor de actualizaciones e instala la versión nueva sin que el jugador haga nada. Así llegó a la 1.4.18. Sin eso, cada corrección tendría que esperar a que cada jugador la instalara.",
          },
        },
      ],
    },
    {
      heading: {
        en: "A queue that survives closing the app",
        es: "Una cola que sobrevive al cerrar",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "I assumed the player would close the app or lose the connection halfway through an upload. When a recording finishes it goes into a queue saved on disk, so closing the app only pauses it. The queue sends the sessions in order, retries when the connection drops and shows where each one stands.",
            es: "Di por hecho que el jugador iba a cerrar la app o quedarse sin conexión a media subida. Al terminar, cada grabación entra en una cola guardada en disco: cerrar la app solo la pausa. La cola envía las partidas en orden, reintenta si se cae la conexión y muestra cómo va cada una.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Keeping video off the API",
        es: "El video lejos de la API",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The video never goes through the API: it travels straight from the app to storage, and the API only answers small requests. Analysing a video takes far longer than a web request should, so the API puts a job on a queue and answers at once. A worker picks it up, reads the video and measures things like how long the player stood idle.",
            es: "El video nunca pasa por la API: va directo de la app al almacenamiento, y la API solo atiende peticiones pequeñas. Analizar un video tarda mucho más que una petición web, entonces la API deja un trabajo en una cola y responde de inmediato. Un worker lo toma, lee el video y mide cosas como cuánto tiempo estuvo quieto el jugador.",
          },
        },
        {
          type: "custom",
          component: "Pipeline",
          span: "wide",
          tone: "ink",
          caption: {
            en: "The cloud as two bands of ink: the wide one is the video, straight to storage; the thin one is everything else. A drawing of how the pieces connect.",
            es: "La nube en dos bandas de tinta: la ancha es el video, directo al almacenamiento; la delgada, todo lo demás. Un dibujo de cómo se conectan las piezas.",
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
                en: "The app's local data, including the upload queue.",
                es: "Los datos locales de la app, incluida la cola de subida.",
              },
            },
            {
              name: "Clerk",
              why: {
                en: "Sign-in, with the OAuth flow started from the desktop.",
                es: "El inicio de sesión, con el flujo OAuth iniciado desde el escritorio.",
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

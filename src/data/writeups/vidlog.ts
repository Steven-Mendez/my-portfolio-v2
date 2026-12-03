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
    en: "For a model to learn to play a video game, it needs to watch people play and know what they pressed at every moment. Vidlog is what I built for MILRD AI to get that data: a desktop app that records the game along with everything the player presses, and the cloud backend that receives it.",
    es: "Para que un modelo aprenda a jugar un videojuego, necesita ver a gente jugando y saber qué presionaron en cada momento. Vidlog es lo que hice para MILRD AI para conseguir esos datos: una app de escritorio que graba la partida junto con todo lo que presiona el jugador, y el backend en la nube que lo recibe.",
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
            en: "A recording here is two things in step: the video of the game, and every key press and mouse movement. If you only have one of them, it's no use as training data.",
            es: "Una grabación aquí son dos cosas sincronizadas: el video del juego y cada tecla y movimiento del mouse. Si solo tienes una de las dos, no sirve como dato de entrenamiento.",
          },
        },
        {
          type: "p",
          text: {
            en: "I also have to collect both from the players' own computers. That means a large file, a connection that can drop and a game I can't disturb.",
            es: "Además tengo que recoger las dos desde las computadoras de los propios jugadores. Eso significa un archivo grande, una conexión que se puede caer y una partida que no debo estorbar.",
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
            en: "This is client work for MILRD AI, on a direct contract, and the code is private. I built both halves. The player installs the app, signs in and records a session, and the app uploads the recording in the background, even if the connection drops. The backend stores the recording, analyses it and leaves it ready to use as data.",
            es: "Este es trabajo para un cliente, MILRD AI, con un contrato directo, y el código es privado. Construí las dos mitades. El jugador instala la app, inicia sesión y graba una partida, y la app sube la grabación en segundo plano, aunque se caiga la conexión. El backend guarda la grabación, la analiza y la deja lista para usarse como dato.",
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
      heading: {
        en: "Rewriting it in Electron",
        es: "Reescribirla en Electron",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "The app runs in the middle of a stranger's game, so it has to stay out of the way and never lose a recording. My first version was written in Python with PySide6. I rewrote it in Electron, React and TypeScript, and now one codebase builds for Windows, macOS and Linux.",
            es: "La app corre en medio de la partida de un desconocido, así que tiene que estorbar poco y no perder nunca una grabación. Mi primera versión la escribí en Python con PySide6. La reescribí en Electron, React y TypeScript, y ahora un solo código compila para Windows, macOS y Linux.",
          },
        },
        {
          type: "p",
          text: {
            en: "It also updates itself. It asks its own update server for new versions and installs them without the player doing anything, and it got to version 1.4.18 that way. A desktop app has to work like this, because otherwise every fix waits for each player to install it.",
            es: "También se actualiza sola. Le pregunta a su propio servidor si hay versiones nuevas y las instala sin que el jugador haga nada, y así llegó a la versión 1.4.18. Una app de escritorio tiene que funcionar así, porque si no cada corrección espera a que cada jugador la instale.",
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
            en: "A session is a big file, and a player can close the app or lose the connection halfway through an upload. I assumed that would happen. When a recording is finished, I put it in a queue saved on disk, so closing the app only pauses it. In the background the queue sends each session in order, retries when the connection drops and shows where each one stands.",
            es: "Una partida es un archivo grande, y el jugador puede cerrar la app o quedarse sin conexión a la mitad de la subida. Di por hecho que eso iba a pasar. Cuando una grabación termina, la pongo en una cola guardada en disco, así que cerrar la app solo la pausa. En segundo plano la cola envía cada partida en orden, reintenta si se cae la conexión y muestra en qué va cada una.",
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
            en: "The video never goes through the API. It travels straight from the app to storage, and the API only answers small requests, which kept it small and fast. Analysing a video takes far longer than a web request should, so the API puts a job on a queue and answers at once. A worker picks it up, reads the video and measures things like how long the player stood idle.",
            es: "El video nunca pasa por la API. Va directo de la app al almacenamiento, y la API solo atiende peticiones pequeñas, lo que la dejó pequeña y rápida. Analizar un video toma mucho más de lo que debe tardar una petición web, así que la API pone un trabajo en una cola y responde de inmediato. Un worker lo toma, lee el video y mide cosas como cuánto tiempo estuvo quieto el jugador.",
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

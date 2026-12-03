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
    en: "For a model to learn to play a video game, it has to watch real people play and know exactly what they pressed at every moment. MILRD AI needed that data, and the people who could produce it were players at home, on their own computers. To get it, I built Vidlog for MILRD AI: a desktop app that records the game along with every key and mouse movement, and the backend that receives it all.",
    es: "Para que un modelo aprenda a jugar un videojuego, tiene que ver a gente real jugando y saber exactamente qué presionó en cada momento. MILRD AI necesitaba esos datos, y quienes podían producirlos eran jugadores en sus casas, en sus propias computadoras. Para conseguirlos hice Vidlog para MILRD AI: una app de escritorio que graba la partida junto con cada tecla y movimiento del mouse, y el backend que lo recibe todo.",
  },
  pageTitle: {
    en: "Vidlog, a desktop recorder in Electron with FastAPI on AWS",
    es: "Vidlog, una grabadora de escritorio en Electron con FastAPI en AWS",
  },
  description: {
    en: "How I built Vidlog for MILRD AI, which records gameplay with the player's inputs as machine-learning data. An Electron desktop app, an upload queue to S3 that survives restarts and a FastAPI backend with SQS.",
    es: "Cómo hice Vidlog para MILRD AI, que graba partidas con las entradas del jugador como datos de machine learning. Una app de escritorio en Electron, una cola de subida a S3 que sobrevive a los reinicios y un backend en FastAPI con SQS.",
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
            en: "Think of how you'd learn a game by watching someone over their shoulder. You see the screen, but you also need to see their hands. A model learns the same way, so every recording is really two things that have to stay in step: the video of the game, and every key press and mouse movement. One without the other is no use for training.",
            es: "Piensa en cómo aprenderías un juego viendo a alguien por encima del hombro. Ves la pantalla, pero también necesitas verle las manos. Un modelo aprende igual, así que cada grabación en realidad son dos cosas que tienen que ir sincronizadas, el video del juego y cada tecla y movimiento del mouse. Una sin la otra no sirve para entrenar.",
          },
        },
        {
          type: "p",
          text: {
            en: "The tricky part is where it all happens. Everything gets recorded on each player's own computer, which means a large file, a connection that can drop at any moment and a game I can't get in the way of. Those three things shaped almost every decision that follows.",
            es: "Lo complicado es dónde pasa todo. Todo se graba en la computadora de cada jugador, y eso significa un archivo grande, una conexión que se puede caer en cualquier momento y una partida que no puedo estorbar. Esas tres cosas definieron casi todas las decisiones que vienen después.",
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
            en: "I built both halves, with two users in mind. For the player, recording had to be simple: install the app, sign in and record a session, and the app uploads it in the background, even if the connection drops. For MILRD AI, every recording had to arrive whole and usable. On the other side, the backend (the part that runs on servers, out of sight) stores each recording, analyses it and leaves it ready to use as training data. It's client work, so the code is private.",
            es: "Hice las dos mitades, pensando en dos usuarios. Para el jugador, grabar tenía que ser simple: instala la app, inicia sesión y graba su partida, y la app la sube en segundo plano aunque se caiga la conexión. Para MILRD AI, cada grabación tenía que llegar completa y lista para usarse. Del otro lado, el backend (la parte que corre en servidores, donde nadie la ve) guarda cada grabación, la analiza y la deja lista para usarse como datos de entrenamiento. Es trabajo para un cliente, así que el código es privado.",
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
            en: "The desktop app while recording, drawn as a wireframe rather than captured.",
            es: "La app de escritorio mientras graba, dibujada como wireframe y no capturada.",
          },
        },
      ],
    },
    {
      heading: {
        en: "A prototype first, then a rebuild",
        es: "Primero un prototipo, después la reconstrucción",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "I wrote the first version in Python with PySide6, and its job was to get a prototype out fast and prove the idea worked. It did that, but using it wasn't a great experience. Once the idea was validated, I rebuilt it for the people using it, in Electron, React and TypeScript.",
            es: "La primera versión la escribí en Python con PySide6, y su trabajo era sacar un prototipo rápido y probar que la idea funcionaba. Lo logró, pero usarla no era una buena experiencia. Una vez validada la idea, la reconstruí pensando en quienes la usan, en Electron, React y TypeScript.",
          },
        },
        {
          type: "p",
          text: {
            en: "Electron lets you build a desktop app with the same technology as a website. The rebuild made the app much nicer to use and let me add new features, and now one codebase builds for Windows, macOS and Linux, so the same app reaches a player on any of the three.",
            es: "Electron permite hacer una app de escritorio con la misma tecnología de una página web. La reconstrucción hizo la app mucho más agradable de usar y me permitió agregar funciones nuevas, y ahora un solo código compila para Windows, macOS y Linux, así que la misma app le llega a un jugador en cualquiera de los tres.",
          },
        },
        {
          type: "p",
          text: {
            en: "I also made it update itself, the way your phone's apps do. It checks its own update server and installs the new version without the player doing anything, and that's how it got to 1.4.18. Without that, every fix would have had to wait for each player to install it by hand.",
            es: "También hice que se actualizara sola, como las apps de tu teléfono. Consulta su propio servidor de actualizaciones e instala la versión nueva sin que el jugador haga nada, y así llegó a la 1.4.18. Sin eso, cada corrección habría tenido que esperar a que cada jugador la instalara a mano.",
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
            en: "From the start I assumed the player would close the app or lose the connection halfway through an upload. So when a recording finishes, it goes into a queue saved on disk, a bit like an email outbox. Closing the app only pauses it, and nothing gets lost.",
            es: "Desde el principio di por hecho que el jugador iba a cerrar la app o quedarse sin conexión a media subida. Por eso, al terminar, cada grabación entra en una cola guardada en disco, un poco como la bandeja de salida del correo. Cerrar la app solo la pausa, y no se pierde nada.",
          },
        },
        {
          type: "p",
          text: {
            en: "The queue sends the sessions in order, tries again when the connection comes back and shows the player where each one stands.",
            es: "La cola envía las partidas en orden, vuelve a intentar cuando regresa la conexión y le muestra al jugador cómo va cada una.",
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
            en: "Video files are heavy, so I kept them away from the API, the part of the backend the app talks to. The video travels straight from the app to storage on AWS S3 and the API only handles the small requests.",
            es: "Los archivos de video pesan mucho, así que los mantuve lejos de la API, la parte del backend con la que habla la app. El video viaja directo de la app al almacenamiento en AWS S3 y la API solo atiende las peticiones pequeñas.",
          },
        },
        {
          type: "p",
          text: {
            en: "Analysing a video takes far longer than a web request should, so the API doesn't do it on the spot. It works like a kitchen order ticket: the API leaves a job on a queue (SQS) and answers straight away, and a worker, a separate program that only does this, picks it up when it's free. It reads the video and measures things like how long the player stood idle.",
            es: "Analizar un video tarda mucho más de lo que debería tardar una petición web, así que la API no lo hace en el momento. Funciona como la comanda de una cocina: la API deja un trabajo en una cola (SQS) y responde de inmediato, y un worker, un programa aparte que solo se dedica a eso, lo toma cuando está libre. Lee el video y mide cosas como cuánto tiempo estuvo quieto el jugador.",
          },
        },
        {
          type: "custom",
          component: "Pipeline",
          span: "wide",
          tone: "ink",
          caption: {
            en: "A drawing of how the pieces connect in the cloud. The wide band is the video going straight to storage, and the thin one is everything else.",
            es: "Un dibujo de cómo se conectan las piezas en la nube. La banda ancha es el video, que va directo al almacenamiento, y la delgada es todo lo demás.",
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
                en: "The desktop app, with one codebase for three operating systems.",
                es: "La app de escritorio, con un solo código para tres sistemas operativos.",
              },
            },
            {
              name: "Drizzle ORM",
              why: {
                en: "The data the app keeps on the player's computer, including the upload queue.",
                es: "Los datos que la app guarda en la computadora del jugador, incluida la cola de subida.",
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
              why: {
                en: "The API the app talks to.",
                es: "La API con la que habla la app.",
              },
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
              why: {
                en: "Where the recordings are stored.",
                es: "Donde se guardan las grabaciones.",
              },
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

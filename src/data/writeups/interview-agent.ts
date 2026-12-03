import iaSettings from "@/assets/work/interview-agent/settings.jpg"
import transcript from "@/assets/work/interview-agent/transcript.jpg"
import { session } from "@/components/writeup/custom/interview-agent/session"
import type { Writeup } from "./types"

export const interviewAgent: Writeup = {
  slug: "interview-agent",
  lead: {
    en: "I wanted a way to practise job interviews out loud, after a bot that interviewed me did it badly. That's why I built Interview Agent. You give it your CV and the job offer, an AI interviewer talks with you by voice, and when you're done it shows you how each answer could have been better.",
    es: "Quería una forma de practicar entrevistas de trabajo en voz alta, después de que un bot me entrevistara mal. Para eso hice Interview Agent. Le das tu CV y la oferta, un entrevistador con IA conversa contigo por voz y, cuando terminas, te enseña cómo podrías haber mejorado cada respuesta.",
  },
  pageTitle: {
    en: "Interview Agent: Voice AI Mock Interviews",
    es: "Interview Agent: entrevistas de práctica por voz con IA",
  },
  description: {
    en: "How I built Interview Agent, a voice app to rehearse job interviews out loud, with three AI agents on LiveKit, LangGraph, FastAPI and React, and the product choices behind it.",
    es: "Cómo hice Interview Agent, una app de voz para ensayar entrevistas en voz alta, con tres agentes de IA sobre LiveKit, LangGraph, FastAPI y React, y las decisiones de producto detrás.",
  },
  // The home page's tile picture: the real transcript tab of a session.
  cover: {
    image: transcript,
    alt: {
      en: "The Transcript tab of an Interview Agent session: the interviewer's questions and the candidate's answers, each with its time",
      es: "La pestaña de transcripción de una sesión de Interview Agent: las preguntas del entrevistador y las respuestas del candidato, cada una con su hora",
    },
  },
  mood: { opening: "ink" },
  role: {
    en: "Full-stack engineer",
    es: "Ingeniero full stack",
  },
  published: "2026-10-27",
  updated: "2026-12",
  chapters: [
    {
      heading: {
        en: "It started with a bot that talked over me",
        es: "Empezó con un bot que me interrumpía",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "It all started with a real job interview that was run by a bot. It took forever to answer, it talked over me and it cut my answers short.",
            es: "Todo empezó con una entrevista de trabajo de verdad que me hizo un bot. Tardaba en responder, me interrumpía y me dejaba las respuestas a medias.",
          },
        },
        {
          type: "p",
          text: {
            en: "Afterwards I wrote down what I'd want from an interviewer. I wanted it to wait until I'd finished, to answer quickly, to remember what I'd said and to judge what I said rather than how smoothly I said it. That list became the product's requirements. The person I had in mind was someone like me, with a real interview coming up and wanting to rehearse it out loud first, and almost every decision below goes back to one point on that list.",
            es: "Al salir anoté lo que yo le pediría a un entrevistador. Que espere a que termine, que responda rápido, que se acuerde de lo que dije y que juzgue lo que digo y no qué tan fluido sueno. Esa lista se convirtió en los requisitos del producto. La persona que tenía en mente era alguien como yo, con una entrevista real en camino y ganas de ensayarla antes en voz alta, y casi todas las decisiones que cuento abajo salen de un punto de esa lista.",
          },
        },
      ],
    },
    {
      heading: { en: "Setting up an interview", es: "Preparar una entrevista" },
      blocks: [
        {
          type: "p",
          text: {
            en: "I wanted getting started to ask as little of you as possible. You upload your CV, paste the job offer and choose the level, the language, how long it lasts and what kind of questions you want. Those few choices are what make the practice look like the interview you're actually preparing for. Then it happens by voice, in English or Spanish, like a video call.",
            es: "Quería que empezar te pidiera lo menos posible. Subes tu CV, pegas la oferta y eliges el nivel, el idioma, cuánto dura y qué tipo de preguntas quieres. Esas pocas opciones son las que hacen que la práctica se parezca a la entrevista que de verdad estás preparando. Después todo es por voz, en inglés o en español, como una videollamada.",
          },
        },
        {
          type: "clip",
          src: "/work/interview-agent/new-interview",
          width: 1512,
          height: 806,
          alt: {
            en: "Screen recording: the New interview form, with the job offer being typed next to the CV upload box",
            es: "Grabación de pantalla: el formulario de nueva entrevista, con la oferta escribiéndose junto a la caja para subir el CV",
          },
          caption: {
            en: "All it needs is a CV and a job offer.",
            es: "Solo necesita un CV y una oferta.",
          },
        },
        {
          type: "figure",
          image: iaSettings,
          alt: {
            en: "The Settings screen: the interviewer's name, language, voice, personality and instructions",
            es: "La pantalla de ajustes: nombre, idioma, voz, personalidad e instrucciones del entrevistador",
          },
          caption: {
            en: "The interviewer's settings.",
            es: "Los ajustes del entrevistador.",
          },
        },
      ],
    },
    {
      heading: { en: "Three agents, one model", es: "Tres agentes, un modelo" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Behind the scenes there's a React web app (what you see in the browser), a FastAPI API (the server the app talks to) and a voice worker that handles the call, all sharing one PostgreSQL database. I split the AI into three agents. An agent is an AI model with one clear job and the tools to do it, a bit like a hiring panel where each person covers one part. All three use the same OpenAI model, and I set the interviewer to reason the least on purpose. A fast interviewer feels better than a smarter, slower one, and answering quickly was on my list.",
            es: "Por detrás hay una app web en React (lo que ves en el navegador), una API en FastAPI (el servidor con el que habla la app) y un worker de voz que se encarga de la llamada, todos sobre la misma base de datos PostgreSQL. La IA la repartí entre tres agentes. Un agente es un modelo de IA con un trabajo claro y las herramientas para hacerlo, algo así como un panel de entrevista donde cada persona cubre una parte. Los tres usan el mismo modelo de OpenAI, y a propósito hice que el entrevistador sea el que menos razona. Un entrevistador rápido se siente mejor que uno más listo pero lento, y responder rápido estaba en mi lista.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The planner** reads the offer and the CV and decides which topics to cover.",
              "**The interviewer** talks with you in real time. LiveKit handles the audio and LangGraph decides the next question.",
              "**The evaluator** grades the interview once it's over, and always quotes what you said.",
            ],
            es: [
              "**El planificador** lee la oferta y el CV y decide qué temas cubrir.",
              "**El entrevistador** habla contigo en tiempo real. LiveKit se encarga del audio y LangGraph decide la siguiente pregunta.",
              "**El evaluador** califica la entrevista al final, y siempre cita lo que dijiste.",
            ],
          },
        },
        {
          type: "custom",
          component: "SessionPlayer",
          span: "wide",
          caption: {
            en: "A real session shown as a log. In the margin you can see which agent is speaking and what it decides.",
            es: "Una sesión real mostrada como registro. Al margen ves qué agente habla y qué decide.",
          },
          text: {
            en: session.rows.map((r) => r.note.en),
            es: session.rows.map((r) => r.note.es),
          },
        },
        {
          type: "p",
          text: {
            en: "In the session above you can watch the interviewer ask, listen, follow up when an answer is vague and move on once a topic is covered. I also left things out on purpose. The planner and the evaluator always answer in a fixed format, like filling in a form, so their results can go straight to the screen without extra work. And I didn't add a vector database, the kind of search index you need when an AI has to look things up in a big pile of documents (that's what people call RAG). A CV is short, so I simply give each agent the whole thing, and that's one less piece to build and keep running.",
            es: "En la sesión de arriba se ve cómo el entrevistador pregunta, escucha, repregunta si la respuesta quedó vaga y avanza cuando el tema ya está cubierto. También dejé cosas fuera a propósito. El planificador y el evaluador siempre responden con un formato fijo, como quien llena un formulario, así que lo que producen va directo a la pantalla sin trabajo extra. Y no agregué una base de datos vectorial, que es el tipo de índice que hace falta cuando una IA tiene que buscar en un montón de documentos (a eso le llaman RAG). Un CV es corto, así que simplemente se lo paso entero a cada agente, y es una pieza menos que construir y mantener.",
          },
        },
      ],
    },
    {
      heading: { en: "What you get at the end", es: "Lo que recibes al final" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Practising only helps if you know what to change. When the interview ends, each weak answer shows up next to a better version, written only from what you actually said, so it never puts experience in your mouth that you don't have. Each topic also gets a grade backed by quotes from you, and the full transcript is saved.",
            es: "Practicar sirve de poco si no sabes qué cambiar. Al terminar, cada respuesta floja aparece junto a una versión mejor, escrita solo con lo que tú dijiste, así que nunca te inventa experiencia que no tienes. Cada tema recibe además una nota respaldada con citas tuyas, y la transcripción completa queda guardada.",
          },
        },
        {
          type: "clip",
          src: "/work/interview-agent/results",
          width: 1512,
          height: 806,
          alt: {
            en: "Screen recording of the results: the summary, the improved answers, one topic opened and the transcript",
            es: "Grabación de pantalla de los resultados: el resumen, las respuestas mejoradas, un tema abierto y la transcripción",
          },
          caption: {
            en: "The results of a real practice session.",
            es: "Los resultados de una práctica real.",
          },
        },
        {
          type: "p",
          text: {
            en: "I also wanted the feedback to be fair. It only grades what it actually heard, so if a bit of audio gets lost, it never counts against you as a wrong answer. And if the interview didn't get to the important topics, you still get feedback per topic but no overall score. Without those topics there isn't enough to back up a global grade.",
            es: "También quería que la evaluación fuera justa. Solo califica lo que de verdad escuchó, así que si se pierde un pedazo de audio, nunca cuenta en tu contra como respuesta incorrecta. Y si la entrevista no llegó a los temas importantes, igual recibes comentarios por tema, pero no una nota global. Sin esos temas no hay suficiente para respaldar una nota global.",
          },
        },
      ],
    },
    {
      heading: {
        en: "The audio I stopped building myself",
        es: "El audio que dejé de hacer yo",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "In the first version I built the audio myself, and it never sounded human. So I made a call about where my time should go and handed the audio to LiveKit, a platform built for live audio and video. It takes care of echo, interruptions and reconnecting, and a trained model decides when you've finished talking, which covers the first point on my list. That way my time goes into the agents.",
            es: "En la primera versión hice el audio yo mismo, y nunca sonó humano. Así que decidí dónde poner mi tiempo y le dejé el audio a LiveKit, una plataforma hecha para audio y video en vivo. Se encarga del eco, las interrupciones y la reconexión, y un modelo entrenado decide cuándo terminaste de hablar, que era el primer punto de mi lista. Así mi tiempo se va en los agentes.",
          },
        },
        {
          type: "p",
          text: {
            en: "Every question and answer is saved the moment it happens. If your connection drops halfway through, the interview picks up right where it stopped, so you don't lose the practice you already did. It also helped me. I used it to prepare for my own interviews, and it probably helped me get my next role.",
            es: "Cada pregunta y cada respuesta se guarda en el momento. Si se te cae la conexión a medio camino, la entrevista sigue donde se quedó, así no pierdes lo que ya practicaste. A mí también me sirvió. Lo usé para prepararme para mis propias entrevistas, y probablemente me ayudó a conseguir mi próximo puesto.",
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
              name: "TanStack Start · React",
              why: {
                en: "The web app, served from Vercel.",
                es: "La app web, servida desde Vercel.",
              },
            },
            {
              name: "FastAPI",
              why: {
                en: "The API for interviews, plans and results, on FastAPI Cloud.",
                es: "La API de entrevistas, planes y resultados, en FastAPI Cloud.",
              },
            },
            {
              name: "LiveKit Agents",
              why: {
                en: "The audio. It listens, speaks and knows when you've finished.",
                es: "El audio. Escucha, habla y sabe cuándo terminaste.",
              },
            },
            {
              name: "LangGraph",
              why: {
                en: "The interviewer's decisions, saved before each question so nothing is lost if something fails.",
                es: "Las decisiones del entrevistador, guardadas antes de cada pregunta para no perder nada si algo falla.",
              },
            },
            {
              name: "OpenAI",
              why: {
                en: "One model for the three agents.",
                es: "Un modelo para los tres agentes.",
              },
            },
            {
              name: "PostgreSQL · Neon",
              why: {
                en: "The data, and sign-in with Google or GitHub.",
                es: "Los datos, y el inicio de sesión con Google o GitHub.",
              },
            },
            {
              name: "Grafana · Sentry",
              why: {
                en: "Anonymous metrics and errors.",
                es: "Métricas anónimas y errores.",
              },
            },
            {
              name: "Docker · Terraform · GitHub Actions",
              why: {
                en: "Local development, infrastructure and deploys.",
                es: "Desarrollo local, infraestructura y despliegues.",
              },
            },
          ],
        },
      ],
    },
  ],
}

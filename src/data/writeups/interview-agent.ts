import iaSettings from "@/assets/work/interview-agent/settings.jpg"
import transcript from "@/assets/work/interview-agent/transcript.jpg"
import { session } from "@/components/writeup/custom/interview-agent/session"
import type { Writeup } from "./types"

export const interviewAgent: Writeup = {
  slug: "interview-agent",
  lead: {
    en: "I built Interview Agent to practise job interviews out loud. You give it your CV and the job offer, it interviews you by voice, and at the end it shows you how to improve each answer.",
    es: "Hice Interview Agent para practicar entrevistas de trabajo hablando. Le das tu CV y la oferta, te entrevista en voz alta y al final te muestra cómo mejorar cada respuesta.",
  },
  pageTitle: {
    en: "Interview Agent: Voice AI Mock Interviews",
    es: "Interview Agent: entrevistas de práctica por voz con IA",
  },
  description: {
    en: "How I built Interview Agent, a voice mock-interview app with three AI agents on LiveKit, LangGraph, FastAPI and React. Architecture, prompts and trade-offs.",
    es: "Cómo construí Interview Agent, una app de voz para practicar entrevistas con tres agentes de IA sobre LiveKit, LangGraph, FastAPI y React. Arquitectura, prompts y decisiones.",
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
        en: "A bot that talked over me",
        es: "Un bot que me interrumpía",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "It started with a job interview a bot gave me: it was slow to answer, talked over me and cut my answers short.",
            es: "Todo empezó con una entrevista de trabajo que me hizo un bot: tardaba en responder, me interrumpía y me cortaba las respuestas.",
          },
        },
        {
          type: "p",
          text: {
            en: "Afterwards I wrote down what I'd want from an interviewer: wait until I finish, answer quickly, remember what I said and judge the content, not how smoothly I said it. I built Interview Agent from that list.",
            es: "Al salir anoté lo que le pediría a un entrevistador: que espere a que termine, que responda rápido, que recuerde lo que dije y que juzgue el contenido, no qué tan fluido soné. Con esa lista armé Interview Agent.",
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
            en: "You upload your CV, paste the job offer and pick the level, language, length and type of questions. The interview itself is by voice, in English or Spanish.",
            es: "Subes tu CV, pegas la oferta y eliges nivel, idioma, duración y tipo de preguntas. La entrevista es por voz, en inglés o en español.",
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
            en: "A CV and a job offer are all it needs.",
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
            en: "Underneath there's a React web app, a FastAPI API and a voice worker, all on one PostgreSQL database. The work is split between three agents on the same OpenAI model; the interviewer is the one that reasons the least, because it has to answer fast.",
            es: "Por debajo hay una app web en React, una API en FastAPI y un worker de voz, todos sobre la misma base de datos PostgreSQL. El trabajo se reparte entre tres agentes que usan el mismo modelo de OpenAI; el entrevistador es el que menos razona, porque tiene que responder rápido.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The planner** reads the offer and the CV and decides which topics to cover.",
              "**The interviewer** talks with you in real time: LiveKit handles the audio and LangGraph decides the next question.",
              "**The evaluator** grades the interview once it's over, always quoting what you said.",
            ],
            es: [
              "**El planificador** lee la oferta y el CV y decide qué temas cubrir.",
              "**El entrevistador** habla contigo en tiempo real: LiveKit lleva el audio y LangGraph decide la siguiente pregunta.",
              "**El evaluador** califica al terminar, siempre citando lo que dijiste.",
            ],
          },
        },
        {
          type: "custom",
          component: "SessionPlayer",
          span: "wide",
          caption: {
            en: "A real session, as a log. The margin says which agent speaks and what it decides.",
            es: "Una sesión real, como registro. Al margen, qué agente habla y qué decide.",
          },
          text: {
            en: session.rows.map((r) => r.note.en),
            es: session.rows.map((r) => r.note.es),
          },
        },
        {
          type: "p",
          text: {
            en: "In the session above the interviewer asks, listens, follows up when an answer is vague and moves on when a topic is covered. A fast interviewer feels better than a smarter, slower one. The planner and the evaluator return a fixed format, so their output goes straight to the screen. There's no vector database: a CV is short enough to hand to each agent whole.",
            es: "En la sesión de arriba el entrevistador pregunta, escucha, repregunta si la respuesta quedó vaga y avanza cuando el tema está cubierto. Un entrevistador rápido se siente mejor que uno más listo pero lento. El planificador y el evaluador devuelven un formato fijo, y sus resultados van directo a la pantalla. No hay base de datos vectorial: un CV es corto y se lo paso entero a cada agente.",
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
            en: "When the interview ends, each weak answer appears next to a better version written only with what you said, and each topic gets a grade with quotes. The full transcript is saved.",
            es: "Al terminar, cada respuesta floja aparece junto a una versión mejor, escrita solo con lo que tú dijiste, y cada tema recibe una nota con citas. La transcripción completa queda guardada.",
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
            en: "Only what was heard gets graded: lost audio never counts as a wrong answer. And if the interview didn't get to important topics, you get feedback per topic but no overall score.",
            es: "Solo se califica lo que se oyó: un audio perdido nunca cuenta como respuesta incorrecta. Y si la entrevista no llegó a temas importantes, hay comentarios por tema pero no nota global.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Audio I stopped building",
        es: "El audio que dejé de hacer",
      },
      blocks: [
        {
          type: "p",
          text: {
            en: "In the first version I built the audio myself, and it never sounded human. Now LiveKit handles echo, interruptions and reconnection, and a trained model decides when you've finished talking. My time goes into the agents.",
            es: "En la primera versión hice el audio yo mismo, y nunca sonó humano. Ahora LiveKit se encarga del eco, las interrupciones y la reconexión, y un modelo entrenado decide cuándo terminaste de hablar. Mi tiempo se va en los agentes.",
          },
        },
        {
          type: "p",
          text: {
            en: "Every question and answer is saved as it happens: if the connection drops, the interview picks up where it stopped.",
            es: "Cada pregunta y cada respuesta se guarda en el momento: si se cae la conexión, la entrevista sigue donde quedó.",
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
                en: "The audio: listening, speaking and knowing when you have finished.",
                es: "El audio: escuchar, hablar y saber cuándo terminaste.",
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

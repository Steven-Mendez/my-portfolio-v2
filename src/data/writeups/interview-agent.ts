import iaSettings from "@/assets/work/interview-agent/settings.jpg"
import transcript from "@/assets/work/interview-agent/transcript.jpg"
import { session } from "@/components/writeup/custom/interview-agent/session"
import type { Writeup } from "./types"

export const interviewAgent: Writeup = {
  slug: "interview-agent",
  lead: {
    en: "Interview Agent is a voice app I built for practising job interviews. You give it your CV and the job offer, it interviews you out loud, and afterwards it shows you how to improve each answer.",
    es: "Interview Agent es una app de voz que hice para practicar entrevistas de trabajo. Le das tu CV y la oferta, te entrevista en voz alta y después te muestra cómo mejorar cada respuesta.",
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
            en: "This started after a job interview I had with a bot. It was slow to answer, it talked over me and it cut my answers short.",
            es: "Esto empezó después de una entrevista de trabajo con un bot. Tardaba en responder, me interrumpía y cortaba mis respuestas.",
          },
        },
        {
          type: "p",
          text: {
            en: "Afterwards I wrote down what I'd actually want from an interviewer: one that waits until I finish, answers quickly, remembers what I said and judges what I said, not how smoothly I said it. Interview Agent is my own project, and that list is what I built it around.",
            es: "Después anoté lo que yo querría de un entrevistador: uno que espere a que termine, responda rápido, recuerde lo que dije y juzgue lo que dije, no lo fluido que sonó. Interview Agent es un proyecto mío, y esa lista es lo que usé para construirlo.",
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
            en: "You upload your CV, paste the job offer and choose the level, the language, the length and the type of questions. The interview then happens by voice, in English or Spanish.",
            es: "Subes tu CV, pegas la oferta y eliges el nivel, el idioma, la duración y el tipo de preguntas. Después la entrevista es por voz, en inglés o en español.",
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
            en: "Under the screens there's a React web app, a FastAPI API and a voice worker, all around one PostgreSQL database. The work is split between three agents. They all run on the same OpenAI model, but I made the interviewer the one that thinks the least, because it has to answer fast.",
            es: "Debajo de las pantallas hay una app web en React, una API en FastAPI y un worker de voz, todo alrededor de una sola base de datos PostgreSQL. El trabajo se reparte entre tres agentes. Todos usan el mismo modelo de OpenAI, pero hice que el entrevistador sea el que menos piensa, porque tiene que responder rápido.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**The planner** reads the offer and the CV and decides which topics to cover.",
              "**The interviewer** talks with you in real time. LiveKit handles the audio and LangGraph decides the next question.",
              "**The evaluator** grades the interview once it is over, always with quotes from what you said.",
            ],
            es: [
              "**El planificador** lee la oferta y el CV y decide qué temas cubrir.",
              "**El entrevistador** habla contigo en tiempo real. LiveKit se encarga del audio y LangGraph decide la siguiente pregunta.",
              "**El evaluador** califica la entrevista cuando termina, siempre con citas de lo que dijiste.",
            ],
          },
        },
        {
          type: "custom",
          component: "SessionPlayer",
          span: "wide",
          caption: {
            en: "A real session, as a log. The margin says which agent speaks and what it decides.",
            es: "Una sesión real, como registro. El margen dice qué agente habla y qué decide.",
          },
          text: {
            en: session.rows.map((r) => r.note.en),
            es: session.rows.map((r) => r.note.es),
          },
        },
        {
          type: "p",
          text: {
            en: "In the session above, the interviewer asks, listens, asks again when an answer is vague and moves on when a topic is done. I learned that a fast interviewer felt better than a smarter, slower one. The planner and the evaluator return a fixed format, so their results reach the screen without anyone checking them first. I didn't use a vector database either: a CV is short enough to give to each agent whole.",
            es: "En la sesión de arriba, el entrevistador pregunta, escucha, repregunta cuando una respuesta queda vaga y avanza cuando un tema está cubierto. Aprendí que un entrevistador rápido se sintió mejor que uno más listo y más lento. El planificador y el evaluador devuelven un formato fijo, así que sus resultados llegan a la pantalla sin que nadie los revise antes. Tampoco usé una base de datos vectorial: un CV es lo bastante corto para dárselo entero a cada agente.",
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
            es: "Al terminar la entrevista, cada respuesta floja aparece junto a una versión mejor escrita solo con lo que dijiste, y cada tema recibe una nota con citas. La transcripción completa queda guardada.",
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
            en: "I was careful about what gets graded. Only what was heard counts: lost audio is never marked as a wrong answer. And if the interview left out important topics, you get feedback per topic but no overall score.",
            es: "Fui cuidadoso con lo que se califica. Solo cuenta lo que se oyó: un audio perdido nunca se marca como respuesta incorrecta. Y si la entrevista dejó fuera temas importantes, recibes comentarios por tema pero no una nota global.",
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
            en: "Most of my time went into the parts a screenshot doesn't show. My first version built the audio myself, and it never felt human. Now LiveKit handles echo, interruptions and reconnection, and a trained model decides when you have finished talking. Building my own audio showed me my time was better spent on the agents.",
            es: "Casi todo mi tiempo se fue en lo que no se ve en una captura. En mi primera versión hice el audio yo mismo y nunca sonó humana. Ahora LiveKit se encarga del eco, las interrupciones y la reconexión, y un modelo entrenado decide cuándo terminaste de hablar. Hacer mi propio audio me mostró que mi tiempo rendía más en los agentes.",
          },
        },
        {
          type: "p",
          text: {
            en: "The other thing I cared about was not losing anything. Every answer is saved as it happens, so if the connection drops the interview continues where it stopped.",
            es: "Lo otro que me importó fue no perder nada. Cada pregunta y respuesta se guarda en el momento, así que si se cae la conexión, la entrevista sigue donde quedó.",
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
                es: "Los datos, y el acceso con Google o GitHub.",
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

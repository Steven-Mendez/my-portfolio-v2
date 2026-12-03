import iaSettings from "@/assets/work/interview-agent/settings.jpg"
import transcript from "@/assets/work/interview-agent/transcript.jpg"
import { session } from "@/components/writeup/custom/interview-agent/session"
import type { Writeup } from "./types"

export const interviewAgent: Writeup = {
  slug: "interview-agent",
  lead: {
    en: "Interview Agent is a voice app for practising job interviews. It reads your CV and the job offer, interviews you out loud and then shows you how to improve each answer.",
    es: "Interview Agent es una app de voz para practicar entrevistas de trabajo. Lee tu CV y la oferta, te entrevista en voz alta y después te muestra cómo mejorar cada respuesta.",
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
      heading: { en: "The problem", es: "El problema" },
      blocks: [
        {
          type: "p",
          text: {
            en: "I built it after a job interview with a bot. It was slow to answer, talked over me and cut my answers short.",
            es: "La hice después de una entrevista de trabajo con un bot. Tardaba en responder, me interrumpía y cortaba mis respuestas.",
          },
        },
        {
          type: "p",
          text: {
            en: "So I wrote down what I wanted instead: an interviewer that waits until I finish, answers quickly, remembers what I said and judges what I said, not how smoothly I said it.",
            es: "Así que anoté lo que quería en su lugar: un entrevistador que espere a que termine, responda rápido, recuerde lo que dije y juzgue lo que dije, no lo fluido que sonó.",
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
            en: "Interview Agent is my own project. You upload your CV, paste the job offer and choose the level, the language, the length and the type of questions. Then the interview happens by voice, in English or Spanish: the interviewer asks, listens, asks again when an answer is vague and moves on when a topic is done.",
            es: "Interview Agent es un proyecto mío. Subes tu CV, pegas la oferta y eliges el nivel, el idioma, la duración y el tipo de preguntas. Después la entrevista es por voz, en inglés o en español: el entrevistador pregunta, escucha, repregunta cuando una respuesta queda vaga y avanza cuando un tema está cubierto.",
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
            en: "At the end, each weak answer appears next to a better version written only with what you said, and each topic gets a grade with quotes. The full transcript is saved.",
            es: "Al final, cada respuesta floja aparece junto a una versión mejor escrita solo con lo que dijiste, y cada tema recibe una nota con citas. La transcripción completa queda guardada.",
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
      ],
    },
    {
      heading: { en: "The hard part", es: "Lo difícil" },
      blocks: [
        {
          type: "p",
          text: {
            en: "Most of my time went into the parts a screenshot doesn't show.",
            es: "Casi todo mi tiempo se fue en lo que no se ve en una captura.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "**I stopped building the audio myself.** My first version never felt human. Now LiveKit handles echo, interruptions and reconnection, and a trained model decides when you have finished talking.",
              "**Nothing is lost.** Every answer is saved as it happens, so if the connection drops the interview continues where it stopped.",
              "**Only what was heard is graded.** Lost audio does not count as a wrong answer. If the interview left out important topics, there is feedback per topic but no overall score.",
            ],
            es: [
              "**Dejé de construir el audio yo mismo.** Mi primera versión nunca sonó humana. Ahora LiveKit se encarga del eco, las interrupciones y la reconexión, y un modelo entrenado decide cuándo terminaste de hablar.",
              "**No se pierde nada.** Cada pregunta y respuesta se guarda en el momento. Si se cae la conexión, la entrevista sigue donde quedó.",
              "**Solo se califica lo que se oyó.** Un audio perdido no cuenta como respuesta incorrecta. Si la entrevista dejó fuera temas importantes, hay comentarios por tema pero no nota global.",
            ],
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
            en: "It's a React web app, a FastAPI API and a voice worker, all around one PostgreSQL database. Three agents share the work, all on the same OpenAI model, but the interviewer thinks the least, because it has to answer fast:",
            es: "Es una app web en React, una API en FastAPI y un worker de voz, todo alrededor de una sola base de datos PostgreSQL. Tres agentes se reparten el trabajo, todos con el mismo modelo de OpenAI, pero el entrevistador es el que menos piensa, porque tiene que responder rápido:",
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
          type: "p",
          text: {
            en: "I didn't use a vector database: a CV is short enough to give to each agent whole.",
            es: "No usé una base de datos vectorial. Un CV es lo bastante corto para dárselo entero a cada agente.",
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
              "**Don't rebuild what is already solved.** Building my own audio showed my time was better spent on the agents.",
              "**Speed matters more than intelligence.** A fast interviewer felt better than a smarter, slower one.",
              "**Structured answers make AI reliable.** The planner and the evaluator return a fixed format, so their results reach the screen unchecked.",
            ],
            es: [
              "**No reconstruir lo que ya está resuelto.** Hacer mi propio audio me mostró que mi tiempo rendía más en los agentes.",
              "**La velocidad importa más que la inteligencia.** Un entrevistador rápido se sintió mejor que uno más listo y más lento.",
              "**Las respuestas estructuradas hacen confiable a la IA.** El planificador y el evaluador devuelven un formato fijo, así que sus resultados llegan a la pantalla sin revisión previa.",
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

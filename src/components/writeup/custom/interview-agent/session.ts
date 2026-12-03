/**
 * The real session behind the page's transcript pieces. Every spoken line is
 * copied from the Transcript, Topics and Overview tabs of one of the owner's
 * own practice interviews (the recording `results.mp4`): the interviewer
 * "Emma", the candidate (the owner) and the evaluator's topics. The session
 * was held in Spanish, so `say.es` is the original and `say.en` is a
 * translation, shown beside it and labelled as such. Text of the app itself
 * (`ui`) is in the page's language; the margin notes (`note`) are the
 * author's and come from the write-up and the repo's docs.
 * Timestamps are the app's own (1:50 AM and so on). Nothing here is invented.
 */

export type Loc = { en: string; es: string }
export type Say = { es: string; en: string }
export type Who = "plan" | "interviewer" | "candidate" | "system" | "evaluator"

export interface Row {
  id: string
  who: Who
  /** The app's own timestamp for the line, when it shows one. */
  time?: string
  /** Text of the app (labels, verdicts), in the page's language. */
  ui?: Loc
  /** A spoken or generated line: Spanish original with an English translation. */
  say?: Say
  /** A list of lines (the plan's topics), each with its translation. */
  items?: Say[]
  /** A second labelled block (the evaluator's "Try this next"). */
  extra?: { label: Loc; say: Say }
  /** The margin annotation: who decides what. */
  note: Loc
}

export const speakerLabel: Record<Who, Loc> = {
  plan: { en: "Planner", es: "Planificador" },
  interviewer: { en: "Interviewer · Emma", es: "Entrevistador · Emma" },
  candidate: { en: "Candidate", es: "Candidato" },
  system: { en: "Closing", es: "Cierre" },
  evaluator: { en: "Evaluator", es: "Evaluador" },
}

export const session: { meta: Loc; rows: Row[] } = {
  meta: {
    en: "Mid-level · Deep, up to 25 min · Oct 23, 2026",
    es: "Nivel medio · Profunda, hasta 25 min · 23 oct 2026",
  },
  rows: [
    {
      id: "plan",
      who: "plan",
      ui: { en: "Plan · 7 topics", es: "Plan · 7 temas" },
      items: [
        {
          es: "Primeros 30 días: oportunidad de IA en repuestos",
          en: "First 30 days: an AI opportunity in spare parts",
        },
        {
          es: "Responsabilidad de punta a punta en una funcionalidad",
          en: "Owning a feature end to end",
        },
        {
          es: "Una decisión verificable de API y datos",
          en: "A verifiable API and data decision",
        },
        {
          es: "Decisiones y límites de una integración RAG",
          en: "Decisions and limits of a RAG integration",
        },
        {
          es: "Del benchmark a una decisión de publicación",
          en: "From benchmark to a release decision",
        },
        {
          es: "Caso de seguros: utilidad sin exposición indebida",
          en: "Insurance case: usefulness without undue exposure",
        },
        {
          es: "Transferencia y adopción por usuarios no técnicos",
          en: "Handover and adoption by non-technical users",
        },
      ],
      note: {
        en: "The planner picks the topics. Before the call it read the offer and my CV and chose these seven, in this order.",
        es: "El planificador elige los temas. Antes de la llamada leyó la oferta y mi CV y escogió estos siete, en este orden.",
      },
    },
    {
      id: "ask-1",
      who: "interviewer",
      time: "1:50",
      say: {
        es: "Hola, Steven, soy Emma, gerente de Transformación Digital. En repuestos queremos agilizar consultas, pero aún no sabemos dónde está el principal problema: ¿cómo usarías tus primeros 30 días para elegir una oportunidad concreta de IA y justificar su impacto en el negocio?",
        en: "Hi, Steven, I'm Emma, Digital Transformation manager. In spare parts we want to speed up customer queries, but we don't yet know where the main problem is: how would you use your first 30 days to choose one concrete AI opportunity and justify its business impact?",
      },
      note: {
        en: "The interviewer decides what to ask. It opens topic 1, and its decision is saved before the question is spoken.",
        es: "El entrevistador decide qué preguntar. Abre el tema 1, y su decisión se guarda antes de decir la pregunta.",
      },
    },
    {
      id: "answer-1",
      who: "candidate",
      time: "1:52",
      say: {
        es: "Agilizar consultas puede significar cosas muy distintas: que el cliente no sabe qué pieza necesita, que el asesor tarda en encontrarla en el catálogo, que no hay inventario y nadie sabe cómo o cuándo llega, o que la cotización se demora por Aprobaciones. […] Entonces, las primeras 2 semanas la pasaría en el mostrador y en el centro de contacto viendo cómo se atiende una consulta real de principio a fin.",
        en: "Speeding up queries can mean very different things: the customer doesn't know which part they need, the advisor takes long to find it in the catalogue, there is no stock and nobody knows how or when it arrives, or the quote is held up by approvals. […] So I would spend the first 2 weeks at the counter and in the contact centre, watching a real query from start to finish.",
      },
      note: {
        en: "Nothing gets graded yet. My answer is saved once the voice pipeline confirms it, and only confirmed text counts as evidence.",
        es: "Todavía no se califica nada. Mi respuesta se guarda cuando el reconocimiento de voz la confirma, y solo el texto confirmado cuenta como evidencia.",
      },
    },
    {
      id: "ask-2",
      who: "interviewer",
      time: "1:52",
      say: {
        es: "Mencionaste el tiempo buscando piezas y las devoluciones por errores: si tu observación confirmara que la búsqueda en catálogo es el principal cuello de botella, ¿qué oportunidad concreta priorizarías y cómo estimarías y comprobarías su beneficio durante el resto del mes?",
        en: "You mentioned the time spent looking for parts and the returns caused by mistakes: if your observation confirmed that catalogue search is the main bottleneck, which concrete opportunity would you prioritise, and how would you estimate and verify its benefit over the rest of the month?",
      },
      note: {
        en: "The interviewer decides to ask again, building on what I'd just said about searching for parts and returns. At mid-level it follows up once per topic and no more.",
        es: "El entrevistador decide repreguntar, y se apoya en lo que yo acababa de decir sobre la búsqueda de piezas y las devoluciones. En nivel medio repregunta una vez por tema y nada más.",
      },
    },
    {
      id: "answer-2",
      who: "candidate",
      time: "1:53",
      say: {
        es: "Priorizaría un asistente de búsqueda de piezas para los asesores. Escriben la consulta como la dice el cliente o el modelo y año del vehículo. […] En las últimas 2 semanas hago un piloto con 2 o 3 asesores usando el catálogo real y comparo sus tiempos y errores contra el resto del equipo.",
        en: "I would prioritise a part-search assistant for the advisors. They type the query the way the customer says it, or the model and year of the vehicle. […] In the last 2 weeks I run a pilot with 2 or 3 advisors using the real catalogue and compare their times and errors against the rest of the team.",
      },
      note: {
        en: "The interviewer doesn't speak until the turn detector decides I've finished. This is exactly what the bot in my story got wrong.",
        es: "El entrevistador no habla hasta que el detector de turnos decide que terminé. Esto es justo lo que el bot de mi historia hacía mal.",
      },
    },
    {
      id: "ask-3",
      who: "interviewer",
      time: "1:53",
      say: {
        es: "Ese piloto permitiría contrastar rapidez y errores. Pasando a Interview Agent, ¿podés contarme una funcionalidad que hayas llevado personalmente desde la necesidad hasta una versión utilizable, destacando una decisión tuya, por qué la tomaste y cómo comprobaste que funcionaba?",
        en: "That pilot would let you compare speed and errors. Moving on to Interview Agent, can you tell me about a feature you took yourself from the need to a usable version, highlighting a decision of yours, why you made it and how you checked it worked?",
      },
      note: {
        en: "The interviewer decides to move on. Topic 1 is covered, so it goes on to topic 2.",
        es: "El entrevistador decide avanzar. El tema 1 está cubierto, así que pasa al tema 2.",
      },
    },
    {
      id: "answer-3",
      who: "candidate",
      time: "1:54",
      say: {
        es: "No me gustó ni la forma en que recibía los turnos, llámese turnos por el tiempo en el que yo dejo de hablar y la gente habla en sí mismo. Aparte, no me gustaban tampoco las preguntas que me hacía o las aclaraciones que me hacía. Entonces decidí hacer el mío propio.",
        en: "I didn't like how it took turns either, I mean the time between when I stop talking and when it speaks. Also, I didn't like the questions it asked me, or its clarifications. So I decided to make my own.",
      },
      note: {
        en: "This is the story from the top of this page, told to the interviewer I built.",
        es: "Es la misma historia del principio de esta página, contada al entrevistador que hice.",
      },
    },
    {
      id: "close",
      who: "system",
      ui: {
        en: "The interviewer finished the farewell. This confirms agent playout, not complete playback in your browser.",
        es: "El entrevistador terminó la despedida. Esto confirma que el agente la emitió, no que se reprodujera completa en tu navegador.",
      },
      note: {
        en: "To close, the farewell goes out through the same audio, the speech recognition finishes and the transcript is sealed. Only after that are there any results.",
        es: "Para cerrar, la despedida sale por el mismo audio, el reconocimiento de voz termina y se sella la transcripción. Solo después de eso hay resultados.",
      },
    },
    {
      id: "grade",
      who: "evaluator",
      ui: {
        en: "Topic 2 · Partly demonstrated",
        es: "Tema 2 · Demostrado en parte",
      },
      say: {
        es: "Entonces decidí hacer el mío propio. Yo implementé toda la funcionalidad. Desde cero, tanto el frontend como el backend. Y las interacciones con servicios externos como por ejemplo OpenAI y LiveKit.",
        en: "So I decided to make my own. I implemented the whole feature. From scratch, both the frontend and the backend. And the interactions with external services such as OpenAI and LiveKit.",
      },
      extra: {
        label: { en: "Try this next", es: "Prueba esto a continuación" },
        say: {
          es: "Preparar un relato de cinco frases: necesidad, alcance propio, decisión y razón, forma real de ejecutar la versión y un cambio concreto motivado por una prueba. Si no hubo ese cambio, decirlo sin inventarlo.",
          en: "Prepare a five-sentence account: need, own scope, decision and reason, how the version was really run, and one concrete change prompted by a test. If there was no such change, say so without making one up.",
        },
      },
      note: {
        en: "The evaluator judges each topic separately, and every judgment quotes what was said. Here it quotes me and tells me what to practise.",
        es: "El evaluador juzga cada tema por separado, y cada juicio cita lo que se dijo. Aquí me cita y me dice qué practicar.",
      },
    },
    {
      id: "verdict",
      who: "evaluator",
      ui: {
        en: "Limited role coverage. Some essential role requirements were outside this session. No overall score or hiring verdict is available.",
        es: "Cobertura limitada del puesto. Algunos requisitos esenciales del puesto quedaron fuera de esta sesión. No hay nota global ni veredicto de contratación.",
      },
      note: {
        en: "The evaluator decides there's no overall score. It only gives one when every essential requirement has come up, and here some were missing.",
        es: "El evaluador decide que no hay nota global. Solo la da cuando salieron todos los requisitos esenciales, y aquí faltaron algunos.",
      },
    },
  ],
}

/** Notes under the transcripts: what is original and what is translated. */
export const originNote: Loc = {
  en: "A real practice session of mine, held in Spanish. The Spanish is word for word, and the English under it is my translation. The margin notes are mine too.",
  es: "Es una práctica real mía. Las líneas son textuales. Las etiquetas de la app, que están en inglés, las traduje yo. Las notas del margen también son mías.",
}

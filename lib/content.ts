/**
 * TODO EL CONTENIDO DE LA PÁGINA ESTÁ EN ESTE ARCHIVO.
 *
 * Cada texto lleva sus dos idiomas juntos (es / en) para que nunca cuenten
 * historias distintas.
 *
 * Datos de ejemplo: las cifras creadas con `sample(...)` son inventadas y solo
 * muestran cómo se verá el diseño. La página las marca como «Dato de ejemplo»
 * y `next build` se detiene mientras quede alguna.
 * Para reemplazar una, cambia `sample(` por `real(` y escribe el dato confirmado.
 * Un caso con `sample: true` es inventado por completo: reescríbelo y borra esa línea.
 * Un caso con `unconfirmed: true` viene de la versión anterior: si es correcto, borra esa línea.
 * Si no existe un dato que se pueda demostrar, borra la línea.
 */

import type { Chapter } from "./chapters";
import type { DiagramId } from "./diagrams";

export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];
export type Text = Record<Lang, string>;

export interface Metric {
  value: Text;
  label: Text;
  sample: boolean;
}

export type Status = "production" | "professional" | "personal";
export type Profile = "data" | "ai" | "software";

export interface CaseStudy {
  /** También identifica su diagrama en lib/diagrams.ts. */
  id: DiagramId;
  area: Exclude<Profile, "software">;
  title: Text;
  status: Status;
  /** Caso inventado completo: se muestra marcado y bloquea la publicación. */
  sample?: boolean;
  /** Caso tomado de la versión anterior que Anthony aún debe confirmar: también bloquea la publicación. */
  unconfirmed?: boolean;
  challenge: Text;
  work: Text;
  outcome: Text;
  tools: string[];
  metrics: Metric[];
  repo?: string;
}

export interface WebProject {
  title: Text;
  detail: Text;
  image: string;
  demo?: string;
  repo?: string;
}

const t = (es: string, en: string): Text => ({ es, en });
const same = (text: string): Text => ({ es: text, en: text });

/** Cifra inventada: visible con marca y bloquea la publicación. */
const sample = (value: Text, label: Text): Metric => ({ value, label, sample: true });
/** Cifra confirmada por Anthony. */
const real = (value: Text, label: Text): Metric => ({ value, label, sample: false });

export const LINKS = {
  github: "https://github.com/Jhan24b",
  linkedin: "https://www.linkedin.com/in/anthony-torres-13591b1b5/",
  credentials: "https://www.linkedin.com/in/anthony-torres-13591b1b5/details/certifications/",
};

/** Certificación destacada. Cambia aquí el nombre, el año o el enlace: se actualiza en toda la página. */
export const CERTIFICATION = {
  name: "Databricks Certified Data Engineer Associate",
  issuer: "Databricks",
  year: "2026",
  /** Reemplazar por el enlace individual de verificación. */
  url: LINKS.credentials,
};

/**
 * Años de experiencia en cada campo: cámbialos solo aquí y se actualizan en toda la página.
 * Son años cumplidos. IA pasa a «+2 años» al completar el segundo. Los periodos se superponen: no se suman.
 */
export const YEARS: Record<Profile, Text> = {
  software: t("+5 años", "5+ years"),
  data: t("+4 años", "4+ years"),
  ai: t("+1 año", "1+ year"),
};

export const PROFILE = {
  name: "Anthony J. Torres",
  role: t("Ingeniero de datos e IA", "Data and AI engineer"),
  headline: t("Datos que siguen llegando, aunque algo falle.", "Data that keeps arriving, even when something fails."),
  intro: t(
    "Empecé creando software, crucé a los datos y hoy los pongo a trabajar con IA. He procesado grandes volúmenes en telecomunicaciones y ahora trabajo en el sector financiero.",
    "I started out building software, crossed over to data and now put it to work with AI. I have processed large volumes in telecom and now work in the financial sector.",
  ),
};

/** Los tres perfiles, en el orden en que se cuenta la historia. */
export const PROFILES: { id: Profile; chapter: Chapter; short: Text; name: Text; intro: Text; tools: string[] }[] = [
  {
    id: "ai",
    chapter: "ia",
    short: t("IA", "AI"),
    name: t("Ingeniero de IA", "AI engineer"),
    intro: t(
      "Participo en proyectos reales. En uno de ellos uní las dos áreas: preparar los datos y usarlos en un modelo que ayuda a captar y conservar clientes.",
      "I work on real projects. In one of them I joined both areas: preparing the data and using it in a model that helps win and keep customers.",
    ),
    tools: ["Python", "scikit-learn", "TensorFlow", "PyTorch", "LangChain", "Claude API"],
  },
  {
    id: "data",
    chapter: "datos",
    short: t("Datos", "Data"),
    name: t("Ingeniero de datos", "Data engineer"),
    intro: t(
      "Diseño procesos de alto volumen, desde la ingesta hasta la información lista para usar. Hoy trabajo con Azure y Databricks; también he trabajado con AWS.",
      "I design high-volume pipelines, from ingestion to information that is ready to use. Today I work with Azure and Databricks; I have also worked with AWS.",
    ),
    tools: ["PySpark", "Databricks", "SQL", "Azure", "AWS", "Airflow", "dbt"],
  },
  {
    id: "software",
    chapter: "software",
    short: t("Software", "Software"),
    name: t("Ingeniero de software", "Software engineer"),
    intro: t(
      "Mi mundo empezó con el desarrollo de software. Trabajar en el frontend y el backend me dio una visión completa: qué necesita quien usa el sistema y qué ocurre por dentro. Sigo desarrollando como freelancer en mi tiempo libre, porque el origen no se olvida.",
      "My world began with software development. Working on both frontend and backend gave me the full picture: what the user needs and what happens inside. I still build software as a freelancer in my spare time, because you never forget where you started.",
    ),
    tools: ["TypeScript", "React", "Next.js", "Node.js", "MongoDB", "Java"],
  },
];

/** Recorrido profesional, del inicio al presente. */
export const JOURNEY: { id: Profile; detail: Text }[] = [
  { id: "software", detail: t("El frontend y el backend me dieron la visión completa de un sistema.", "Frontend and backend gave me the full view of a system.") },
  { id: "data", detail: t("El backend me llevó a los datos: cómo se guardan, se mueven y se procesan a gran escala.", "The backend led me to data: how it is stored, moved and processed at scale.") },
  { id: "ai", detail: t("Los datos me llevaron a comprender el machine learning y la IA, y qué necesitan para funcionar.", "Data led me to understand machine learning and AI, and what they need to work.") },
];

/** Sectores. No nombrar empresas ni describir trabajo confidencial. */
export const SECTORS: { title: Text; detail: Text }[] = [
  { title: t("Proyectos generales", "General projects"), detail: t("Comercio, mensajería y gestión", "Retail, messaging and management") },
  { title: t("Telecomunicaciones", "Telecom"), detail: t("Datos de alto volumen", "High-volume data") },
  { title: t("Sector financiero", "Financial sector"), detail: t(
      "Mi trabajo actual: migraciones y mejora de procesos, con foco en procesamiento, persistencia, disponibilidad, escalabilidad y optimización",
      "My current work: migrations and process improvement, focused on processing, persistence, availability, scalability and optimization",
    ) },
];

/** Nivel en IA: cámbialo aquí. */
export const AI_LEVEL = t("Nivel junior", "Junior level");

export const CASES: CaseStudy[] = [
  {
    id: "telecom",
    area: "data",
    title: t("15 TB diarios de telecomunicaciones", "15 TB of telecom data a day"),
    status: "professional",
    challenge: t(
      "Cada día llegaban unos 15 TB que había que limpiar antes de que alguien pudiera usarlos.",
      "About 15 TB arrived every day and had to be cleaned before anyone could use them.",
    ),
    work: t(
      "Diseñé y operé un proceso por etapas: varios nodos limpian y perfilan en paralelo, y Databricks procesa el resultado con PySpark.",
      "I designed and ran a staged pipeline: several nodes clean and profile in parallel, and Databricks processes the result with PySpark.",
    ),
    outcome: t(
      "Una versión curada y mucho más ligera, lista para analítica, reportes y modelos.",
      "A curated, much lighter version, ready for analytics, reporting and models.",
    ),
    tools: ["PySpark", "Databricks", "SQL"],
    metrics: [
      real(same("~15 TB"), t("limpiados y perfilados cada día", "cleaned and profiled every day")),
      real(same("1–2 TB"), t("de datos curados como resultado", "of curated data as a result")),
    ],
  },
  {
    id: "migration",
    area: "data",
    title: t("Del sandbox a PySpark", "From sandbox to PySpark"),
    status: "professional",
    challenge: t(
      "Lo que funciona en un sandbox no siempre resiste el volumen ni el ritmo de una operación diaria.",
      "What works in a sandbox does not always survive the volume and pace of daily operation.",
    ),
    work: t(
      "Migro esa lógica a PySpark, la integro en Databricks y comparo los resultados con los originales.",
      "I migrate that logic to PySpark, integrate it into Databricks and compare the results with the originals.",
    ),
    outcome: t(
      "Procesos que pueden crecer con los datos, en lugar de depender de una sola máquina.",
      "Processes that can grow with the data instead of depending on a single machine.",
    ),
    tools: ["PySpark", "Databricks", "Python"],
    metrics: [sample(t("−60 %", "−60%"), t("tiempo de ejecución tras migrar", "run time after migrating"))],
  },
  {
    id: "warehouse",
    area: "data",
    unconfirmed: true,
    title: t("Almacén de datos en Azure", "Data warehouse on Azure"),
    status: "professional",
    challenge: t(
      "Reunir la información en un solo lugar sin que las consultas se vuelvan lentas ni costosas.",
      "Bring information into one place without queries becoming slow or expensive.",
    ),
    work: t(
      "Diseñé y desplegué el almacén en Azure Synapse, con particiones e índices según el uso de cada tabla.",
      "I designed and deployed the warehouse on Azure Synapse, with partitions and indexes based on how each table is used.",
    ),
    outcome: t(
      "Un punto central que abastece a cada área con sus propios datos.",
      "A central hub that supplies each area with its own data.",
    ),
    tools: ["Azure Synapse", "SQL"],
    metrics: [],
  },
  {
    id: "streaming",
    area: "data",
    unconfirmed: true,
    title: t("Eventos en tiempo real en AWS", "Real-time events on AWS"),
    status: "professional",
    challenge: t(
      "Atender los eventos en el momento en que ocurren, no al final del día.",
      "Handle events as they happen, not at the end of the day.",
    ),
    work: t(
      "Construí un flujo sin servidores propios: Kinesis recibe, Lambda procesa y DynamoDB guarda.",
      "I built a serverless flow: Kinesis receives, Lambda processes and DynamoDB stores.",
    ),
    outcome: t(
      "Datos disponibles a los pocos instantes, con capacidad que se ajusta a la demanda.",
      "Data available within moments, with capacity that adjusts to demand.",
    ),
    tools: ["AWS Kinesis", "AWS Lambda", "DynamoDB"],
    metrics: [],
  },
  {
    id: "churn-pipeline",
    area: "data",
    title: t("Datos abiertos, de principio a fin", "Open data, end to end"),
    status: "personal",
    challenge: t(
      "Mostrar un proceso completo y público, algo que el trabajo confidencial no permite.",
      "Show a complete, public pipeline, which confidential work does not allow.",
    ),
    work: t(
      "Organizo un conjunto público sobre pérdida de clientes en capas, con pruebas en dbt y ejecución automática en Airflow.",
      "I organize a public customer churn dataset in layers, with dbt tests and automatic runs in Airflow.",
    ),
    outcome: t(
      "Un proceso repetible que termina en un tablero listo para consultar.",
      "A repeatable pipeline that ends in a dashboard ready to explore.",
    ),
    tools: ["dbt", "Airflow", "PySpark", "PostgreSQL"],
    metrics: [],
  },
  {
    id: "customers",
    area: "ai",
    title: t("Predecir qué clientes llegarán y cuáles conservar", "Predicting which customers to win and keep"),
    status: "professional",
    challenge: t(
      "Había que aprovechar todos los datos disponibles para encontrar posibles clientes y cuidar a los actuales.",
      "All the available data had to be put to use to find potential customers and look after current ones.",
    ),
    work: t(
      "Preparé los datos y construí un modelo que predice y selecciona a quién conviene dirigirse.",
      "I prepared the data and built a model that predicts and selects who to reach out to.",
    ),
    outcome: t(
      "Aumentó la captación de clientes nuevos y mejoró la fidelización de los que ya estaban.",
      "New customer acquisition went up, and loyalty improved among existing ones.",
    ),
    tools: [],
    metrics: [
      real(t("+34 %", "+34%"), t("clientes nuevos captados", "new customers acquired")),
      real(t("+27 %", "+27%"), t("fidelización de clientes", "customer loyalty")),
    ],
  },
  {
    id: "rag",
    area: "ai",
    title: t("Un asistente que responde con tus documentos", "An assistant that answers from your documents"),
    status: "personal",
    challenge: t(
      "Encontrar una respuesta concreta dentro de documentos técnicos extensos.",
      "Find a specific answer inside long technical documents.",
    ),
    work: t(
      "Combino búsqueda por significado con un modelo de lenguaje.",
      "I combine semantic search with a language model.",
    ),
    outcome: t(
      "Preguntas en lenguaje natural y respuestas basadas en el texto original.",
      "Natural-language questions, with answers grounded in the source text.",
    ),
    tools: ["Python", "Claude API", "Chroma", "FAISS"],
    metrics: [],
  },
];

export const CAPABILITIES: { title: Text; detail: Text }[] = [
  { title: t("Ingesta", "Ingestion"), detail: t("Recibir datos de muchas fuentes sin perder ninguno.", "Taking in data from many sources without losing any.") },
  { title: t("Alto volumen", "High volume"), detail: t("Repartir el trabajo para procesar terabytes cada día.", "Spreading the work to process terabytes every day.") },
  { title: t("Escalabilidad", "Scalability"), detail: t("Sumar capacidad cuando los datos crecen, sin rehacer el sistema.", "Adding capacity as data grows, without rebuilding the system.") },
  { title: t("Migración", "Migration"), detail: t("Llevar pruebas de sandbox a procesos estables en PySpark.", "Taking sandbox experiments to stable PySpark processes.") },
  { title: t("Alta disponibilidad", "High availability"), detail: t("Seguir operando cuando una parte deja de responder.", "Staying up when one part stops responding.") },
  { title: t("Resiliencia", "Resilience"), detail: t("Retomar donde quedó, sin duplicar ni perder datos.", "Resuming where it stopped, without duplicating or losing data.") },
  { title: t("Streaming", "Streaming"), detail: t("Procesar los datos a medida que llegan.", "Processing data as it arrives.") },
  { title: t("Lakehouse", "Lakehouse"), detail: t("Reunir archivos y tablas en una sola base para analítica e IA.", "Bringing files and tables together as one base for analytics and AI.") },
  { title: t("Arquitectura por eventos", "Event-driven architecture"), detail: t("Cada cambio avisa a los sistemas que lo necesitan.", "Every change notifies the systems that need it.") },
];

/** Frases que unen los capítulos: IA, luego datos y por último software. */
export const STORY = {
  ai: t("Llegué a la IA después de comprender algo:", "I came to AI after understanding something:"),
  data: t("Antes de la IA estuvieron los datos.", "Before AI, there was data."),
  software: t("¿Y cómo llegué a los datos?", "And how did I get to data?"),
};

/** Eslogan de la escena animada: una frase por momento. */
export const SLOGAN: [Text, Text, Text] = [
  t("Sin datos no hay IA.", "Without data, there is no AI."),
  t("Y sin procesar, los datos no le sirven a nadie.", "And unprocessed data helps no one."),
  t("Por eso trabajo en los dos lados.", "That is why I work on both sides."),
];

export const WEB_PROJECTS: WebProject[] = [
  {
    title: t("Pedidos para una pastelería", "Bakery ordering"),
    detail: t("Catálogo y pagos con Stripe", "Catalog and Stripe payments"),
    image: "/pyyesProject.png",
    demo: "https://pyyes.vercel.app",
    repo: "https://github.com/Jhan24b/Pyyes",
  },
  {
    title: t("Chat en tiempo real", "Real-time chat"),
    detail: t("Mensajería con Socket.io", "Messaging with Socket.io"),
    image: "/chatMe.png",
    demo: "https://chatme-fxip.onrender.com",
  },
  {
    title: t("Acceso de usuarios", "User sign-in"),
    detail: t("Registro e inicio de sesión", "Registration and sign-in"),
    image: "/authpyyes.png",
    demo: "https://authpyees.vercel.app",
    repo: "https://github.com/Jhan24b/AuthPyees",
  },
  {
    title: t("Gestión de minimarket", "Minimarket management"),
    detail: t("Aplicación de escritorio en Java, vendida", "Java desktop application, sold"),
    image: "/minimarketSystem.png",
  },
];

/** Nivel según dónde se ha usado cada herramienta, no según una nota propia. */
export const SKILLS: { title: Text; detail: Text; items: Text[] }[] = [
  {
    title: t("En el trabajo", "On the job"),
    detail: t("Procesos de alto volumen", "High-volume pipelines"),
    items: [same("PySpark"), same("Databricks"), same("Spark SQL"), same("Python"), t("Azure, actualmente", "Azure, currently"), same("AWS"), same("Linux")],
  },
  {
    title: t("Arquitectura", "Architecture"),
    detail: t("Cómo organizo los datos", "How I organize data"),
    items: [same("Lakehouse"), same("Streaming"), t("Arquitectura por eventos", "Event-driven architecture")],
  },
  {
    title: t("Telecomunicaciones", "Telecom"),
    detail: t("Herramientas del sector", "Industry tools"),
    items: [same("MediationZone"), same("UEPE")],
  },
  {
    title: t("En proyectos propios", "In my own projects"),
    detail: t("Construidos o en desarrollo", "Built or in progress"),
    items: [same("dbt"), same("Airflow"), same("PostgreSQL"), same("Claude API"), same("Next.js"), same("MongoDB")],
  },
  {
    title: t("Profundizando ahora", "Going deeper now"),
    detail: t("Lo que sigo aprendiendo", "What I keep learning"),
    items: [same("Scala"), same("scikit-learn"), same("TensorFlow"), same("PyTorch"), same("LangChain")],
  },
];

export const DEGREE = {
  title: t("Bachiller en Ingeniería de Sistemas e Informática", "Bachelor's degree in Systems Engineering and Informatics"),
  institution: "Universidad Tecnológica del Perú",
};

export interface Credential {
  title: Text;
  issuer: string;
  /** Certificación obtenida por examen. */
  exam?: boolean;
}

export const PATH: { year: string; items: Credential[] }[] = [
  {
    year: CERTIFICATION.year,
    items: [
      { title: same(CERTIFICATION.name), issuer: CERTIFICATION.issuer, exam: true },
      { title: same("Future AWS Agent Engineer"), issuer: "Udacity" },
    ],
  },
  {
    year: "2024",
    items: [
      { title: t("Especialización en Machine Learning", "Machine Learning Specialization"), issuer: "Stanford, DeepLearning.AI" },
      { title: t("Especialización en Deep Learning", "Deep Learning Specialization"), issuer: "DeepLearning.AI" },
      { title: same("Front-End React"), issuer: "Meta" },
    ],
  },
  {
    year: "2023",
    items: [
      { title: same("TensorFlow Developer Certificate"), issuer: "Google", exam: true },
      { title: t("Profesional en Ingeniería de IA", "AI Engineering Professional"), issuer: "IBM" },
      { title: t("Especialización Front-End", "Front-End Specialization"), issuer: "Oracle, Alura Latam" },
      { title: same("Google IT Support"), issuer: "Google" },
    ],
  },
  { year: "2022", items: [{ title: same("Python for Everybody"), issuer: "University of Michigan" }] },
];

export const UI = {
  sections: t("Secciones", "Sections"),
  profiles: t("Perfiles", "Profiles"),
  home: t("Inicio", "Home"),
  journey: t("Recorrido", "Journey"),
  journeyTitle: t("De software a datos, y de datos a la IA", "From software to data, and from data to AI"),
  overlap: t("Los periodos se superponen: fui sumando un campo sin dejar el anterior.", "These periods overlap: I added each field without leaving the previous one."),
  sectors: t("Dónde lo he aplicado", "Where I have applied it"),
  unconfirmed: t("Por confirmar", "To be confirmed"),
  capabilities: t("Lo que hago que funcione", "What I keep running"),
  skills: t("Mi nivel, según dónde lo he usado", "My level, by where I have used it"),
  education: t("Formación", "Education"),
  path: t("Cómo me he preparado", "How I have prepared"),
  exam: t("Por examen", "By exam"),
  credentials: t("Ver credenciales en LinkedIn", "See credentials on LinkedIn"),
  contact: t("Contacto", "Contact"),
  contactTitle: t("¿Un equipo que reforzar o un problema de datos por resolver?", "A team to strengthen, or a data problem to solve?"),
  contactCta: t("Escríbeme por LinkedIn", "Message me on LinkedIn"),
  seeCases: t("Ver casos", "See my work"),
  challenge: t("Reto", "Challenge"),
  work: t("Trabajo", "Work"),
  outcome: t("Resultado", "Outcome"),
  cluster: {
    title: t("Pruébalo: apaga un nodo", "Try it: switch off a node"),
    label: t("Simulación: los datos pasan de una cola a tres nodos y llegan curados al final", "Simulation: data goes from a queue to three nodes and arrives curated"),
    sources: t("Fuentes", "Sources"),
    queue: t("Cola", "Queue"),
    node: t("Nodo", "Node"),
    curated: t("Datos curados", "Curated data"),
    messages: [
      t("Todo apagado. Los datos esperan en la cola: no se pierde ninguno.", "All off. Data waits in the queue: none is lost."),
      t("Un nodo sostiene el flujo. Más lento, pero sigue.", "One node carries the flow. Slower, but still going."),
      t("Dos nodos absorben el trabajo del que falta.", "Two nodes absorb the work of the missing one."),
      t("Tres nodos se reparten el trabajo.", "Three nodes share the work."),
    ],
  },
  ofExperience: t("de experiencia", "of experience"),
  sample: t("Dato de ejemplo", "Sample figure"),
  sampleCase: t("Caso de ejemplo", "Sample case"),
  sampleNotice: t(
    "Versión de muestra: lo marcado como ejemplo o por confirmar no es información verificada de Anthony.",
    "Preview version: anything marked as a sample or to be confirmed is not verified information about Anthony.",
  ),
  demo: t("Abrir demo", "Open demo"),
  code: t("Ver código", "View code"),
  skip: t("Ir al contenido", "Skip to content"),
  theme: t("Cambiar entre modo claro y oscuro", "Switch between light and dark mode"),
  photo: t("Retrato de Anthony J. Torres", "Portrait of Anthony J. Torres"),
  status: {
    production: t("En producción", "In production"),
    professional: t("Experiencia profesional", "Professional experience"),
    personal: t("Proyecto personal, en desarrollo", "Personal project, in progress"),
  } satisfies Record<Status, Text>,
};

/** Datos de ejemplo que aún faltan por reemplazar. */
export const pendingSamples = (): string[] =>
  CASES.flatMap((c) => [
    ...(c.sample ? [`${c.title.es}: caso completo`] : []),
    ...(c.unconfirmed ? [`${c.title.es}: por confirmar`] : []),
    ...c.metrics.filter((m) => m.sample).map((m) => `${c.title.es}: ${m.value.es} ${m.label.es}`),
  ]);

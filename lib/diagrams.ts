import type { Text } from "./content";

/**
 * Diagramas de arquitectura. Cada etapa es una columna en computadora y una
 * fila en celular; las posiciones se calculan solas en components/Diagram.tsx.
 */
export type DiagramId = "telecom" | "migration" | "warehouse" | "streaming" | "churn-pipeline" | "customers" | "rag";
/** Plataforma donde corre la pieza. Usar solo las que consten en el proyecto. */
export type Platform = "AWS" | "Azure" | "Databricks";
export type Shape = "box" | "store" | "doc" | "queue";

export interface DiagramNode {
  id: string;
  /** Usa "|" para forzar un salto de línea. */
  label: Text;
  shape?: Shape;
  /** Pieza central del sistema: se dibuja con relleno. */
  key?: boolean;
  platform?: Platform;
}

export interface DiagramSpec {
  alt: Text;
  stages: DiagramNode[][];
  /** [origen, destino, "back"] dibuja un regreso, por ejemplo un reintento. */
  edges: [string, string, "back"?][];
  groups?: { label: Text; from: number; to: number }[];
}

const t = (es: string, en: string): Text => ({ es, en });
const same = (text: string): Text => ({ es: text, en: text });

export const DIAGRAMS: Record<DiagramId, DiagramSpec> = {
  telecom: {
    alt: t(
      "Las fuentes envían 15 TB diarios a tres nodos de limpieza en paralelo. El resultado, de 1 a 2 TB, pasa por Databricks y llega a analítica, reportes y modelos.",
      "Sources send 15 TB a day to three parallel cleaning nodes. The 1 to 2 TB result goes through Databricks and reaches analytics, reports and models.",
    ),
    stages: [
      [{ id: "src", label: t("Fuentes|15 TB al día", "Sources|15 TB a day"), shape: "queue" }],
      [
        { id: "n1", label: t("Limpieza 1", "Cleaning 1") },
        { id: "n2", label: t("Limpieza 2", "Cleaning 2") },
        { id: "n3", label: t("Limpieza N", "Cleaning N") },
      ],
      [{ id: "cur", label: t("Curados|1–2 TB", "Curated|1–2 TB"), shape: "store" }],
      [{ id: "dbx", label: t("Proceso|PySpark", "PySpark|job"), key: true, platform: "Databricks" }],
      [
        { id: "a", label: t("Analítica", "Analytics"), shape: "doc" },
        { id: "r", label: t("Reportes", "Reports"), shape: "doc" },
        { id: "m", label: t("Modelos", "Models"), shape: "doc" },
      ],
    ],
    edges: [["src", "n1"], ["src", "n2"], ["src", "n3"], ["n1", "cur"], ["n2", "cur"], ["n3", "cur"], ["cur", "dbx"], ["dbx", "a"], ["dbx", "r"], ["dbx", "m"]],
    groups: [{ label: t("en paralelo", "in parallel"), from: 1, to: 1 }],
  },
  migration: {
    alt: t(
      "La lógica del sandbox se reescribe en PySpark y corre en Databricks. Los resultados se comparan con los originales; si hay diferencias, se vuelve a la reescritura.",
      "Sandbox logic is rewritten in PySpark and runs on Databricks. Results are compared with the originals; if they differ, it goes back to the rewrite.",
    ),
    stages: [
      [
        { id: "nb", label: same("Notebooks"), shape: "doc" },
        { id: "sc", label: same("Scripts"), shape: "doc" },
      ],
      [{ id: "py", label: t("Reescribir en PySpark", "Rewrite in PySpark"), key: true }],
      [{ id: "dbx", label: t("Ejecutar|en clúster", "Run on|cluster"), platform: "Databricks" }],
      [{ id: "cmp", label: t("Comparar resultados", "Compare results") }],
      [{ id: "out", label: t("Operación diaria", "Daily operation"), shape: "store" }],
    ],
    edges: [["nb", "py"], ["sc", "py"], ["py", "dbx"], ["dbx", "cmp"], ["cmp", "out"], ["cmp", "py", "back"]],
    groups: [{ label: same("sandbox"), from: 0, to: 0 }],
  },
  warehouse: {
    alt: t(
      "Varias fuentes se cargan en Azure Synapse. Un núcleo central con particiones e índices abastece a las distintas áreas.",
      "Several sources load into Azure Synapse. A central hub with partitions and indexes supplies the different business areas.",
    ),
    stages: [
      [
        { id: "a", label: t("Sistemas", "Systems"), shape: "queue" },
        { id: "b", label: t("Archivos", "Files"), shape: "doc" },
      ],
      [{ id: "in", label: t("Carga|por lotes", "Batch|load") }],
      [{ id: "hub", label: t("Núcleo|Synapse", "Synapse|hub"), shape: "store", key: true, platform: "Azure" }],
      [{ id: "opt", label: t("Particiones|e índices", "Partitions|and indexes"), platform: "Azure" }],
      [
        { id: "x", label: t("Área 1", "Area 1"), shape: "doc" },
        { id: "y", label: t("Área 2", "Area 2"), shape: "doc" },
        { id: "z", label: t("Área N", "Area N"), shape: "doc" },
      ],
    ],
    edges: [["a", "in"], ["b", "in"], ["in", "hub"], ["hub", "opt"], ["opt", "x"], ["opt", "y"], ["opt", "z"]],
  },
  streaming: {
    alt: t(
      "Los eventos entran por AWS Kinesis, tres funciones de AWS Lambda los procesan a la vez y DynamoDB los guarda para consultarlos.",
      "Events enter through AWS Kinesis, three AWS Lambda functions process them at once and DynamoDB stores them for queries.",
    ),
    stages: [
      [{ id: "ev", label: t("Eventos", "Events"), shape: "doc" }],
      [{ id: "k", label: same("Kinesis"), shape: "queue", platform: "AWS" }],
      [
        { id: "l1", label: same("Lambda 1"), platform: "AWS" },
        { id: "l2", label: same("Lambda 2"), platform: "AWS" },
        { id: "l3", label: same("Lambda N"), platform: "AWS" },
      ],
      [{ id: "d", label: same("DynamoDB"), shape: "store", key: true, platform: "AWS" }],
      [{ id: "q", label: t("Consultas", "Queries"), shape: "doc" }],
    ],
    edges: [["ev", "k"], ["k", "l1"], ["k", "l2"], ["k", "l3"], ["l1", "d"], ["l2", "d"], ["l3", "d"], ["d", "q"]],
  },
  "churn-pipeline": {
    alt: t(
      "Un conjunto público pasa por tres capas, bronce, plata y oro, coordinadas por Airflow, y llega a un tablero.",
      "A public dataset goes through three layers, bronze, silver and gold, coordinated by Airflow, and reaches a dashboard.",
    ),
    stages: [
      [{ id: "csv", label: t("Datos públicos", "Public data"), shape: "doc" }],
      [{ id: "b", label: t("Bronce|original", "Bronze|original"), shape: "store" }],
      [{ id: "s", label: t("Plata|validada", "Silver|validated"), shape: "store" }],
      [{ id: "g", label: t("Oro|de negocio", "Gold|business"), shape: "store", key: true }],
      [{ id: "d", label: t("Tablero", "Dashboard"), shape: "doc" }],
    ],
    edges: [["csv", "b"], ["b", "s"], ["s", "g"], ["g", "d"]],
    groups: [{ label: t("Airflow + pruebas dbt", "Airflow + dbt tests"), from: 1, to: 3 }],
  },
  customers: {
    alt: t(
      "Los datos de los clientes se limpian y se convierten en variables. Un modelo las usa para seleccionar posibles clientes y clientes por fidelizar.",
      "Customer data is cleaned and becomes features. A model uses them to select potential customers and customers to retain.",
    ),
    stages: [
      [{ id: "src", label: t("Datos de|clientes", "Customer|data"), shape: "store" }],
      [{ id: "prep", label: t("Limpiar|y unir", "Clean|and join") }],
      [{ id: "fe", label: t("Variables", "Features"), shape: "store" }],
      [{ id: "ml", label: t("Modelo de|predicción", "Prediction|model"), key: true }],
      [
        { id: "new", label: t("Posibles|clientes", "Potential|customers"), shape: "doc" },
        { id: "keep", label: t("Clientes por|fidelizar", "Customers|to retain"), shape: "doc" },
      ],
    ],
    edges: [["src", "prep"], ["prep", "fe"], ["fe", "ml"], ["ml", "new"], ["ml", "keep"]],
    groups: [
      { label: t("datos", "data"), from: 0, to: 2 },
      { label: t("IA", "AI"), from: 3, to: 4 },
    ],
  },
  rag: {
    alt: t(
      "Los documentos y la pregunta se convierten en vectores, se buscan los fragmentos más cercanos y el modelo de lenguaje responde con ellos.",
      "Documents and the question become vectors, the closest passages are retrieved and the language model answers with them.",
    ),
    stages: [
      [
        { id: "doc", label: t("Documentos", "Documents"), shape: "doc" },
        { id: "q", label: t("Pregunta", "Question") },
      ],
      [{ id: "emb", label: t("Convertir en vectores", "Turn into vectors") }],
      [{ id: "vec", label: same("Chroma|FAISS"), shape: "store" }],
      [{ id: "llm", label: same("Claude API"), key: true }],
      [{ id: "ans", label: t("Respuesta", "Answer"), shape: "doc" }],
    ],
    edges: [["doc", "emb"], ["q", "emb"], ["emb", "vec"], ["vec", "llm"], ["llm", "ans"]],
  },
};

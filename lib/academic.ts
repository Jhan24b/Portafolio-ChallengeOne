import { AcademicDegree, Credential } from "@/types";

/**
 * Fuente única de la sección "Formación Académica".
 * No depende del perfil (Software / Data / AI-ML): es la misma para todos.
 *
 * Criterio de clasificación:
 *  - Especializaciones → programas de formación de varios cursos.
 *  - Certificaciones   → credenciales obtenidas por examen.
 * Ordenar siempre del más reciente al más antiguo.
 */

export const LINKEDIN_CREDENTIALS_URL =
  "https://www.linkedin.com/in/anthony-torres-13591b1b5/details/certifications/";

export const DEGREE: AcademicDegree = {
  level: { es: "Bachiller en", en: "Bachelor's Degree in" },
  field: {
    es: "Ingeniería de Sistemas e Informática",
    en: "Systems Engineering and Informatics",
  },
  institution: "Universidad Tecnológica del Perú",
  logo: "/utpLogo.png",
  status: "conferred",
};

const same = (text: string) => ({ es: text, en: text });

export const SPECIALIZATIONS: Credential[] = [
  { title: same("Future AWS Agent Engineer"), issuer: "Udacity", year: "2026" },
  {
    title: { es: "Especialización en Machine Learning", en: "Machine Learning Specialization" },
    issuer: "Stanford · DeepLearning.AI",
    year: "2024",
  },
  {
    title: { es: "Especialización en Deep Learning", en: "Deep Learning Specialization" },
    issuer: "DeepLearning.AI",
    year: "2024",
  },
  { title: same("Front-End · React"), issuer: "Meta", year: "2024" },
  {
    title: { es: "Profesional en Ingeniería de IA", en: "AI Engineering Professional" },
    issuer: "IBM",
    year: "2023",
  },
  {
    title: { es: "Especialización Front-End", en: "Front-End Specialization" },
    issuer: "Oracle · Alura Latam",
    year: "2023",
  },
  { title: same("Google IT Support"), issuer: "Google", year: "2023" },
  { title: same("Python for Everybody"), issuer: "University of Michigan", year: "2022" },
];

export const CERTIFICATIONS: Credential[] = [
  {
    title: same("Databricks Certified Data Engineer Associate"),
    issuer: "Databricks",
    year: "2026",
  },
  { title: same("TensorFlow Developer Certificate"), issuer: "Google", year: "2023" },
];

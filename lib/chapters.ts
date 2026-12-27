/** Capítulos de la historia, en el orden en que se leen. Son los destinos del selector de perfiles. */
export const CHAPTERS = ["ia", "datos", "software"] as const;
export type Chapter = (typeof CHAPTERS)[number];

/** Secciones generales de la página. Son los destinos del menú vertical. */
export const SECTIONS = ["inicio", "perfiles", "recorrido", "formacion", "contacto"] as const;
export type Section = (typeof SECTIONS)[number];

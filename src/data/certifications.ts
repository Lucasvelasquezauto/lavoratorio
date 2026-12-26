export type CertificationGroup = "ia" | "liderazgo";

export interface Certification {
  id: string;
  group: CertificationGroup;
  title: string;
  issuer: string;
  /** Duración y año tal como figuran en el certificado. */
  meta: string | { es: string; en: string };
  image: string;
  /** Con destacado, la tarjeta ocupa todo el ancho y muestra este texto. */
  featured?: { es: string; en: string };
}

export const certifications: Certification[] = [
  // Horas y cursos del programa: platzi.com (consultado el 26 dic 2026). El certificado no trae horas.
  {
    id: "ia-para-empresas",
    group: "ia",
    title: "Programa de formación: Inteligencia Artificial para Empresas",
    issuer: "Platzi",
    meta: {
      es: "32 cursos · 61 h de contenido, más práctica · 2026",
      en: "32 courses · 61 h of content, plus practice · 2026",
    },
    image: "/certificaciones/ia-para-empresas-platzi.jpg",
    featured: {
      es: "Un programa completo sobre cómo llevar la inteligencia artificial a una organización: herramientas para los equipos y estrategia para transformar el negocio.",
      en: "A full program on bringing artificial intelligence into an organization: tools for teams and strategy to transform the business.",
    },
  },
  {
    id: "ia-generativa-ser-andi",
    group: "ia",
    title: "Ruta de formación en inteligencia artificial generativa",
    issuer: "Beca SER ANDI · ANDI / Universidad EAFIT (NODO)",
    meta: "110 h · 2026",
    image: "/certificaciones/ruta-ia-generativa-110h-ser-andi.jpg",
  },
  {
    id: "ia-retos-empresariales",
    group: "ia",
    title: "Aplicación de IA generativa en la solución de retos empresariales",
    issuer: "Beca SER ANDI · ANDI / Universidad EAFIT (NODO)",
    meta: "30 h · 2026",
    image: "/certificaciones/ia-generativa-retos-ser-andi.jpg",
  },
  {
    id: "ser-andi",
    group: "ia",
    title: "Hackathon de Inteligencia Artificial",
    issuer: "Beca SER ANDI · ANDI / Universidad EAFIT (NODO)",
    meta: "2026",
    image: "/certificaciones/hackathon-ia-ser-andi.jpg",
  },
  {
    id: "ia-transformacion",
    group: "ia",
    title: "Inteligencia artificial y transformación digital",
    issuer: "Universidad Católica de Oriente",
    meta: "20 h · 2026",
    image: "/certificaciones/ia-transformacion-digital-uco.jpg",
  },
  {
    id: "redes-tensorflow",
    group: "ia",
    title: "Curso profesional de redes neuronales con TensorFlow",
    issuer: "Platzi",
    meta: "16 h · 2026",
    image: "/certificaciones/redes-tensorflow-platzi.jpg",
  },
  {
    id: "fundamentos-llms",
    group: "ia",
    title: "Fundamentos de LLMs",
    issuer: "Platzi",
    meta: "13 h · 2026",
    image: "/certificaciones/fundamentos-llms-platzi.jpg",
  },
  {
    id: "nlp-python",
    group: "ia",
    title: "NLP con Python",
    issuer: "Platzi",
    meta: "10 h · 2026",
    image: "/certificaciones/nlp-python-platzi.jpg",
  },
  {
    id: "redes-convolucionales",
    group: "ia",
    title: "Redes neuronales convolucionales",
    issuer: "Platzi",
    meta: "9 h · 2026",
    image: "/certificaciones/redes-convolucionales-platzi.jpg",
  },
  {
    id: "ia-generativa-msft",
    group: "ia",
    title: "Desarrolla tus habilidades de productividad con IA generativa",
    issuer: "Microsoft y LinkedIn Learning",
    meta: "3 h 42 min · 2025",
    image: "/certificaciones/ia-generativa-microsoft.jpg",
  },
  {
    id: "gestion-talento",
    group: "liderazgo",
    title: "Diplomado en Gestión del Talento y Cultura de Liderazgo",
    issuer: "CESDE",
    meta: { es: "Diplomado · 90 h · 2026", en: "Diploma program · 90 h · 2026" },
    image: "/certificaciones/diplomado-gestion-talento-cesde.jpg",
    featured: {
      es: "Diplomado de 90 horas sobre gestión del talento y cultura de liderazgo, realizado entre marzo y abril de 2026.",
      en: "A 90-hour diploma program on talent management and leadership culture, completed between March and April 2026.",
    },
  },
  {
    id: "gestion-estrategica",
    group: "liderazgo",
    title: "Gestión estratégica de resultados y transformación empresarial",
    issuer: "Universidad Pontificia Bolivariana (UPB)",
    meta: "40 h · 2026",
    image: "/certificaciones/gestion-estrategica-upb.jpg",
  },
  {
    id: "habilidades-comunicacion",
    group: "liderazgo",
    title: "Habilidades de comunicación para conversaciones difíciles",
    issuer: "CESDE",
    meta: "40 h · 2026",
    image: "/certificaciones/conversaciones-dificiles-cesde.jpg",
  },
  {
    id: "creatividad-innovacion",
    group: "liderazgo",
    title: "Creatividad e innovación",
    issuer: "Universidad Pontificia Bolivariana (UPB)",
    meta: "40 h · 2025",
    image: "/certificaciones/creatividad-e-innovacion-upb.jpg",
  },
  {
    id: "comunicacion-liderazgo",
    group: "liderazgo",
    title: "Comunicación y liderazgo",
    issuer: "Universidad Pontificia Bolivariana (UPB)",
    meta: "40 h · 2025",
    image: "/certificaciones/comunicacion-y-liderazgo-upb.jpg",
  },
  {
    id: "liderazgo-empresarial",
    group: "liderazgo",
    title: "Liderazgo empresarial",
    issuer: "Platzi",
    meta: "23 h · 2026",
    image: "/certificaciones/liderazgo-empresarial-platzi.jpg",
  },
  {
    id: "comunicacion-asertiva",
    group: "liderazgo",
    title: "Comunicación asertiva",
    issuer: "Platzi",
    meta: "7 h · 2026",
    image: "/certificaciones/comunicacion-asertiva-platzi.jpg",
  },
];

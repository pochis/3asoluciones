import { z } from "zod";

export const siteContentSchema = z.object({
  hero: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(420),
    imagePath: z.string().max(240),
  }),
  about: z.object({
    title: z.string().min(1).max(120),
    paragraphs: z.array(z.string().min(1).max(600)).length(3),
  }),
  value: z.object({
    title: z.string().min(1).max(140),
    intro: z.string().min(1).max(320),
    pillars: z.array(z.object({
      title: z.string().min(1).max(80),
      description: z.string().min(1).max(320),
    })).length(5),
  }),
  process: z.object({
    title: z.string().min(1).max(100),
    intro: z.string().min(1).max(240),
    steps: z.array(z.object({
      title: z.string().min(1).max(80),
      description: z.string().min(1).max(320),
    })).length(5),
  }),
  services: z.array(z.object({
    title: z.string().min(1).max(100),
    description: z.string().min(1).max(500),
    active: z.boolean(),
  })).length(5),
  vision: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(420),
    closing: z.string().min(1).max(160),
  }),
  faqs: z.array(z.object({
    question: z.string().min(1).max(180),
    answer: z.string().min(1).max(500),
  })).length(5),
  contact: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(420),
    email: z.string().max(254).refine((value) => !value || z.email().safeParse(value).success),
    phone: z.string().max(40).regex(/^[+()\d.\s-]*$/),
    whatsapp: z.string().max(40).regex(/^[+()\d\s-]*$/),
  }),
  legal: z.object({
    privacyUrl: z.string().max(500),
    termsUrl: z.string().max(500),
  }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;

export const brand = {
  name: "3A Software Solutions",
  slogan: "Ideas que evolucionan. Tecnología que transforma.",
  seoTitle: "3A Software Solutions | Desarrollo de Software y Soluciones Digitales",
  seoDescription:
    "Desarrollamos páginas web, software a medida, aplicaciones móviles, e-commerce y soluciones de inteligencia artificial para empresas y emprendedores.",
};

export const defaultSiteContent: SiteContent = {
  hero: {
    title: "La tecnología adecuada transforma negocios.",
    description:
      "Desarrollamos soluciones digitales a medida para empresas que buscan innovar, evolucionar y alcanzar nuevos objetivos.",
    imagePath: "",
  },
  about: {
    title: "Tecnología con propósito. Soluciones con visión.",
    paragraphs: [
      "En 3A Software Solutions somos una empresa enfocada en el desarrollo de soluciones digitales y tecnológicas que responden a los desafíos del mundo empresarial.",
      "Combinamos estrategia, diseño y desarrollo de software para crear productos digitales funcionales, eficientes y preparados para evolucionar.",
      "Trabajamos junto a empresas, emprendedores y organizaciones que buscan aprovechar la tecnología para optimizar sus operaciones, fortalecer su presencia digital y convertir sus ideas en proyectos reales.",
    ],
  },
  value: {
    title: "Más que desarrollar tecnología, creamos soluciones que generan valor.",
    intro:
      "Cada proyecto representa una oportunidad para mejorar la forma en que las empresas trabajan, se conectan y crecen.",
    pillars: [
      { title: "Soluciones personalizadas", description: "Entendemos las necesidades de cada cliente antes de desarrollar una solución." },
      { title: "Innovación constante", description: "Aprovechamos tecnologías modernas para crear productos competitivos." },
      { title: "Calidad y rendimiento", description: "Priorizamos soluciones eficientes, funcionales y bien estructuradas." },
      { title: "Visión de crecimiento", description: "Desarrollamos pensando en las necesidades actuales y futuras de cada negocio." },
      { title: "Compromiso", description: "Trabajamos con comunicación clara y objetivos definidos durante cada etapa." },
    ],
  },
  process: {
    title: "De la idea a la solución.",
    intro: "Un proceso estructurado para convertir necesidades en productos digitales.",
    steps: [
      { title: "Descubrimiento y estrategia", description: "Comprendemos tu negocio, identificamos necesidades y definimos los objetivos del proyecto." },
      { title: "Diseño y planificación", description: "Estructuramos la solución, diseñamos la experiencia y definimos la arquitectura tecnológica." },
      { title: "Desarrollo e implementación", description: "Construimos la solución utilizando tecnologías modernas y buenas prácticas de desarrollo." },
      { title: "Pruebas y optimización", description: "Validamos el funcionamiento, optimizamos el rendimiento y cuidamos cada detalle." },
      { title: "Evolución y acompañamiento", description: "Acompañamos la evolución del producto para adaptarlo a nuevas necesidades y oportunidades." },
    ],
  },
  services: [
    { title: "Desarrollo web", description: "Creamos sitios web, plataformas corporativas y experiencias digitales modernas, rápidas y adaptables. Desarrollamos productos enfocados en rendimiento, experiencia de usuario y posicionamiento digital.", active: true },
    { title: "Software a la medida", description: "Diseñamos y desarrollamos sistemas personalizados para responder a las necesidades específicas de cada negocio. Automatizamos procesos, conectamos sistemas y creamos herramientas que mejoran la eficiencia operativa.", active: true },
    { title: "Aplicaciones móviles", description: "Transformamos ideas en aplicaciones móviles intuitivas y funcionales. Creamos experiencias digitales que conectan negocios con sus usuarios desde cualquier dispositivo.", active: true },
    { title: "Inteligencia artificial y automatización", description: "Integramos inteligencia artificial y automatización en procesos empresariales para reducir tareas repetitivas, mejorar la productividad y aprovechar nuevas oportunidades tecnológicas.", active: true },
    { title: "Comercio electrónico", description: "Desarrollamos tiendas online y plataformas de comercio electrónico diseñadas para ofrecer experiencias de compra intuitivas, gestionar productos y facilitar el crecimiento de los negocios digitales.", active: true },
  ],
  vision: {
    title: "Estamos construyendo lo que viene.",
    description:
      "En 3A Software Solutions trabajamos constantemente en nuevas ideas y soluciones tecnológicas. Muy pronto compartiremos algunos de los proyectos que reflejan nuestra visión, creatividad y pasión por la innovación.",
    closing: "El futuro digital está en desarrollo.",
  },
  faqs: [
    { question: "¿Qué tipo de proyectos desarrolla 3A Software Solutions?", answer: "Desarrollamos sitios web, aplicaciones móviles, software empresarial personalizado, tiendas online y soluciones de inteligencia artificial y automatización." },
    { question: "¿Trabajan con empresas y emprendedores?", answer: "Sí. Trabajamos con empresas, emprendedores y startups que buscan desarrollar productos digitales o mejorar sus procesos mediante tecnología." },
    { question: "¿Pueden desarrollar una solución desde cero?", answer: "Sí. Podemos acompañar el proceso desde la definición de la idea y la planificación hasta el diseño, desarrollo e implementación de la solución." },
    { question: "¿Los proyectos se desarrollan a medida?", answer: "Sí. Cada proyecto se analiza de acuerdo con sus objetivos, necesidades y alcance para definir una solución adecuada." },
    { question: "¿Cómo puedo solicitar una cotización?", answer: "Puedes escribirnos mediante el formulario de contacto. Cuéntanos tu idea y nos pondremos en contacto para conocer los detalles del proyecto." },
  ],
  contact: {
    title: "Hagamos realidad tu próxima idea.",
    description:
      "¿Tienes un proyecto en mente o buscas una solución tecnológica para tu negocio? Estamos listos para escucharte, entender tus necesidades y ayudarte a encontrar el camino adecuado.",
    email: "",
    phone: "",
    whatsapp: "",
  },
  legal: { privacyUrl: "", termsUrl: "" },
};

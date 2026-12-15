// Única fuente de datos del portfolio: la usan las secciones clásicas y el escritorio simulado.

export const LINKEDIN_URL = "https://www.linkedin.com/in/izan-ruiz-morer-a4352b455/";
export const GITHUB_URL = "https://github.com/Pirulox";
export const GITHUB_USER = "Pirulox";
export const EMAIL = "ruizmorerizan@gmail.com";

export const about = {
  paragraphs: [
    "Soy un desarrollador y programador junior con formación en Desarrollo de Aplicaciones Multiplataforma (DAM). Cuento con experiencia práctica en el desarrollo tanto frontend como backend de aplicaciones web, así como en soporte técnico y administración de sistemas.",
    "Me enfoco en crear soluciones digitales integrales y funcionales, adaptándome a las necesidades del proyecto con tecnologías web modernas y bases de datos. Disfruto del aprendizaje continuo y de afrontar nuevos retos tecnológicos.",
  ],
  details: [
    { label: "Ubicación", value: "Zaragoza, España" },
    { label: "Enfoque", value: "Web & Multiplataforma" },
    { label: "Idiomas", value: "Español (Nativo), Inglés (Básico)" },
  ],
};

export const projects = [
  {
    num: "01",
    title: "Portfolio Personal",
    description:
      "Sitio web personal desarrollado para mostrar proyectos y habilidades de programación. Diseñado con una interfaz limpia, tipografía grande y animaciones fluidas.",
    stack: ["HTML", "CSS", "JavaScript", "GSAP"],
    link: "#",
    year: "2026",
  },
  {
    num: "02",
    title: "Proyectos del Ciclo DAM",
    description:
      "Colección de aplicaciones desarrolladas durante el CFGS de Desarrollo de Aplicaciones Multiplataforma, incluyendo apps multiplataforma, bases de datos y desarrollo web.",
    stack: ["HTML", "CSS", "Java", "SQL", "PHP"],
    link: "https://github.com/Pirulox",
    year: "2024 — 2026",
  },
  {
    num: "03",
    title: "Territorio App",
    description:
      "Aplicación móvil multiplataforma diseñada para la gestión territorial y comunitaria. Permite la visualización de datos geográficos, reportes en tiempo real y optimización de flujos de trabajo locales mediante una interfaz intuitiva y optimizada.",
    stack: ["Dart", "Flutter", "Firebase", "Git"],
    link: "https://github.com/Pirulox/territorio-app",
    year: "2026",
  },
];

export const skillCategories = [
  {
    title: "Lenguajes",
    skills: ["HTML5", "CSS3", "JavaScript", "PHP", "Java", "SQL"],
  },
  {
    title: "Frameworks / CMS / Libs",
    skills: ["Node.js", "Wordpress", "Prestashop", "Bootstrap", "GSAP"],
  },
  {
    title: "Herramientas",
    skills: ["Git", "Linux", "VS Code", "Figma", "Docker", "Vercel"],
  },
];

export type TimelineEntry = {
  period: string;
  role: string;
  company: string;
  description: string;
  kind: "experiencia" | "formacion";
  current?: boolean;
};

// Trayectoria completa, de más reciente a más antigua.
export const timeline: TimelineEntry[] = [
  {
    period: "Cursando actualmente",
    current: true,
    kind: "formacion",
    role: "AI Engineer",
    company: "Commit Academy",
    description:
      "Curso de AI Engineer que estoy cursando actualmente en Commit Academy, enfocado en construir aplicaciones y soluciones basadas en inteligencia artificial.",
  },
  {
    period: "Oct 2026",
    kind: "formacion",
    role: "AI Engineer For Developers Associate",
    company: "Datacamp",
    description:
      "Formación especializada en Inteligencia Artificial, enfocada en el desarrollo y aplicación de soluciones basadas en IA. Durante el programa he adquirido conocimientos y habilidades prácticas en el uso de modelos de lenguaje, herramientas de inteligencia artificial y desarrollo de aplicaciones inteligentes, aplicando estos conocimientos a casos prácticos y proyectos reales.",
  },
  {
    period: "Mar 2026 — Jun 2026",
    kind: "experiencia",
    role: "Prácticas FCT - Programador",
    company: "Whitebrand (500 horas)",
    description:
      "Desarrollo frontend y backend de aplicaciones web con HTML, CSS, JavaScript y PHP, incluyendo la personalización de temas y plugins en WordPress. Creación y mantenimiento de módulos personalizados para PrestaShop en PHP. Mantenimiento y soporte de código en producción.",
  },
  {
    period: "2024 — 2026",
    kind: "formacion",
    role: "CFGS — Desarrollo de Aplicaciones Multiplataforma",
    company: "La Salle Santo Ángel, Zaragoza",
    description:
      "Formación especializada en desarrollo de aplicaciones multiplataforma, bases de datos (SQL), programación orientada a objetos (Java), interfaces y desarrollo web (PHP, HTML, CSS, JavaScript).",
  },
  {
    period: "Mar 2024 — Jun 2024",
    kind: "experiencia",
    role: "Prácticas FCT - Soporte Técnico",
    company: "Acer (410 horas)",
    description:
      "Diagnóstico y resolución de incidencias tanto de hardware como de software. Soporte técnico directo a usuarios y mantenimiento correctivo y preventivo de equipos informáticos.",
  },
  {
    period: "2022 — 2024",
    kind: "formacion",
    role: "CFGM — Sistemas Microinformáticos y Redes",
    company: "Salesianos, Zaragoza",
    description:
      "Montaje y mantenimiento de equipos, instalación y configuración de sistemas operativos, redes locales, servicios en red y seguridad informática.",
  },
];

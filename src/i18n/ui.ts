export const locales = ["es", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "es";

type Dict = Record<string, string>;

export const ui: Record<Lang, Dict> = {
  es: {
    "site.title": "Juan Cruz Robledo",
    "site.ogImageAlt": "Juan Cruz Robledo, desarrollador backend e IA aplicada",
    "site.role": "Desarrollador. Soluciones a medida con backend, frontend, automatizaciones e IA.",
    "site.description":
      "Diseño y construyo soluciones a medida: aplicaciones web, sistemas de gestión, automatizaciones e integraciones con IA. Para empresas que necesitan ingeniería sólida y para personas que necesitan que su idea se vuelva un producto que funciona.",

    "nav.home": "Inicio",
    "nav.projects": "Trabajos",
    "nav.skills": "Habilidades",
    "nav.teaching": "Enseñanza",
    "nav.contact": "Contacto",

    "cta.contact": "Hablemos",
    "cta.cv": "Descargar CV",

    "theme.toggle": "Cambiar tema",
    "theme.dark": "Oscuro",
    "theme.light": "Claro",

    "lang.switch": "Cambiar idioma",
    "lang.es": "Español",
    "lang.en": "Inglés",

    "menu.open": "Abrir menú",
    "menu.close": "Cerrar menú",

    "footer.tagline": "Construido con cuidado.",
    "footer.copyright": "Juan Cruz Robledo — Mendoza, Argentina",
    "footer.github": "GitHub",
    "footer.email": "Email",
    "footer.linkedin": "LinkedIn",

    // ───────────────────────── HERO ─────────────────────────
    "hero.eyebrow": "Backend · IA aplicada · Docencia",
    "hero.headline":
      'Desarrollador backend.<br/><span style="color: var(--fg-3);">La IA es mi metodología,</span><br/>no mi atajo.',
    "hero.sub":
      "Diseño y construyo soluciones a medida: aplicaciones web, sistemas de gestión, automatizaciones e integraciones con IA. Trabajo con empresas que necesitan ingeniería sólida y con personas que necesitan que su idea se vuelva un producto que funciona.",
    "hero.credentials.label": "Roles y formación",
    "hero.credentials.profesor": "Profesor — UTN FRM",
    "hero.credentials.tutor": "Tutor — TUPSIeD UTN San Nicolás",
    "hero.credentials.tsu": "TSU en Programación — UTN",

    // ───────────────────────── ABOUT ─────────────────────────
    "about.eyebrow": "Sobre mí",
    "about.title":
      "Dos vidas que se retroalimentan: enseñar y construir.",
    "about.lede":
      "Soy Técnico Universitario en Programación por la UTN. Como tutor acompaño a estudiantes de Programación II (Java) y Programación III (React); en clase también dicto contenido propio sobre metodología SDD y uso profesional de IA. En paralelo construyo backends con Java + Spring Boot y trabajo con un pipeline agéntico de sub-agentes, OpenSpec y memoria persistente. Cada práctica le pone presión a la otra.",

    "about.teach.eyebrow": "Enseño",
    "about.teach.programming.title": "Profesor y tutor en la UTN",
    "about.teach.programming.body":
      "Doy clases presenciales en la UTN Facultad Regional Mendoza y acompaño en línea a estudiantes de la TUPSIeD UTN San Nicolás. Sigo el plan de estudios: fundamentos, Java en Programación II, React en Programación III, hasta arquitectura y buenas prácticas.",
    "about.teach.programming.point1":
      "Profesor — UTN FRM Mendoza · clases presenciales.",
    "about.teach.programming.point2":
      "Tutor — TUPSIeD UTN San Nicolás · modalidad virtual (Ago 2025 — actualidad).",

    "about.teach.methodology.title": "Metodología y IA en el aula",
    "about.teach.methodology.body":
      "Preparé presentaciones propias para enseñar lo que la cursada tradicional todavía no cubre: instalación profesional del entorno de desarrollo, metodología SDD aplicada a un caso real y uso de IA en ingeniería (sub-agentes, memoria persistente, skills, MCP).",
    "about.teach.methodology.point1":
      "Material propio: Instalación de entorno, SDD ejemplo real, Clase IA Gentleman.",
    "about.teach.methodology.point2":
      "Material abierto, dictado en clase y disponible en asincrónico.",

    "about.build.eyebrow": "Construyo",
    "about.build.backend.title": "APIs REST en Java + Spring Boot",
    "about.build.backend.body":
      "Diseño backends con arquitectura hexagonal, autenticación JWT/OAuth2, integraciones de pago (MercadoPago) y comunicación en tiempo real con WebSockets. Es el stack en el que me formé en la cursada y que apliqué en ElBuenSabor.",
    "about.build.backend.point1":
      "Stack: Java 17, Spring Boot, MySQL, Hibernate, MapStruct, Swagger.",
    "about.build.backend.point2":
      "Proyecto destacado: ElBuenSabor — sistema de pedidos para restaurante.",

    "about.build.agentic.title": "Pipeline agéntico, sin atajos",
    "about.build.agentic.body":
      "Trabajo con un pipeline propio: Claude Code como agente principal, sub-agentes en paralelo para investigación, OpenSpec (OPSX) para especificaciones versionadas, Engram para memoria persistente entre sesiones y Skills/MCP para cargar contexto bajo demanda.",
    "about.build.agentic.point1":
      "Herramientas: Claude Code, sub-agentes, OPSX, Engram, Skills, MCP, Stitch.",
    "about.build.agentic.point2":
      "Cada decisión queda documentada y auditable, no improvisada.",

    "about.education.eyebrow": "Formación",
    "about.education.tsu.title": "Tecnicatura Universitaria en Programación",
    "about.education.tsu.body":
      "Universidad Tecnológica Nacional (UTN). Carrera finalizada — título de Técnico Universitario en Programación.",
    "about.education.bachiller.title": "Bachiller en Economía y Administración",
    "about.education.bachiller.body":
      "Instituto Augusto Salinas. Egresado en 2022.",

    "about.closing":
      "Si te interesa combinar ingeniería sólida con metodología agéntica sin perder rigor técnico, hablemos.",

    // ───────────────────────── SKILLS ─────────────────────────
    "skills.eyebrow": "Habilidades",
    "skills.title": "Ingeniería con IA. Sin atajos.",
    "skills.lede":
      "Trabajo con IA como motor de un pipeline de ingeniería, no como autocomplete. Las decisiones técnicas las tomo yo; la IA acelera el flujo. Stack actual y dirección de crecimiento, sin venderte lo que no soy todavía.",

    "skills.groups.backend.title": "Backend",
    "skills.groups.frontend.title": "Frontend",
    "skills.groups.ai.title": "IA aplicada",
    "skills.groups.practices.title": "Prácticas",

    "skills.pivot.eyebrow": "Hacia dónde voy",
    "skills.pivot.title": "AI Engineer — formación en curso",
    "skills.pivot.body":
      "Mi base es backend con Java + Spring Boot. Sumo formación enfocada en ingeniería de aplicaciones LLM: sistemas con recuperación de información, evaluación automática de calidad y operación multi-proveedor. La meta no es reemplazar el rigor de backend; es extenderlo a sistemas con modelos en el flujo crítico.",
    "skills.pivot.point.rag":
      "RAG productivo: chunking, embeddings, reranking, pgvector.",
    "skills.pivot.point.evals":
      "Evaluación automática: eval harnesses, ground truth, calidad medible.",
    "skills.pivot.point.multillm":
      "Multi-proveedor: OpenAI, Anthropic, Azure — abstracción, costo, latencia.",
    "skills.pivot.point.observability":
      "Observabilidad y costo: trazas, dashboards, cost tracking por query.",

    // ───────────────────────── PROJECTS ─────────────────────────
    "projects.eyebrow": "Trabajos",
    "projects.title": "Proyectos backend y herramientas con IA.",
    "projects.viewAll": "Ver todos los trabajos",
    "projects.empty": "Pronto vas a ver más trabajos acá.",
    "projects.pageTitle": "Trabajos",
    "projects.pageLede":
      "Una selección de proyectos backend, frontend y de tooling con IA. Cada caso explica el problema, las decisiones técnicas y lo que aprendí.",

    // ───────────────────────── TEACHING (stub) ─────────────────────────
    "teaching.eyebrow": "Enseñanza",
    "teaching.title": "Material que dicto en clase.",
    "teaching.lede":
      "Presentaciones propias que armé para mis estudiantes en la TUPSIeD UTN y la TUP UTN Mendoza. Material abierto, dictado en clase y disponible asincrónicamente.",
    "teaching.empty":
      "El detalle de cada clase llega en breve. Mientras tanto, escribíme si te interesa el material.",
    "teaching.note.eyebrow": "Una nota",
    "teaching.note.body":
      "Las presentaciones están armadas con HTML estático y se pueden ver desde cualquier navegador. Son material abierto: si querés usarlas en tu cátedra o equipo, escribíme y te paso los fuentes.",

    // ───────────────────────── CONTACT ─────────────────────────
    "contact.eyebrow": "Contacto",
    "contact.title": "Hablemos.",
    "contact.lede":
      "La forma más rápida es por email. También estoy en GitHub y LinkedIn. Escucho propuestas de roles backend, consultoría sobre flujos agénticos o colaboración docente.",
    "contact.email": "Enviar email",
    "contact.github": "Ver GitHub",
    "contact.linkedin": "Ver LinkedIn",
    "contact.channel.email.label": "Email",
    "contact.channel.github.label": "GitHub",
    "contact.channel.linkedin.label": "LinkedIn",
    "contact.cv.title": "¿Querés ver el detalle?",
    "contact.cv.body":
      "El CV resume formación, experiencia, stack y proyectos en una página.",
    "contact.meta.eyebrow": "Antes de escribir",
    "contact.meta.body":
      "Estoy en Mendoza, Argentina (GMT-3). Respondo emails de lunes a viernes en menos de 24 horas. Si tu mensaje es sobre una propuesta concreta, contame: contexto del equipo, tipo de rol o proyecto, y plazo aproximado. Eso ahorra ida y vuelta.",
  },
  en: {
    "site.title": "Juan Cruz Robledo",
    "site.ogImageAlt": "Juan Cruz Robledo, backend developer and applied AI",
    "site.role": "Developer. Custom solutions across backend, frontend, automation, and AI.",
    "site.description":
      "I design and build custom solutions: web apps, management systems, automations, and AI integrations. For companies that need solid engineering and for people who need their idea to become a product that works.",

    "nav.home": "Home",
    "nav.projects": "Work",
    "nav.skills": "Skills",
    "nav.teaching": "Teaching",
    "nav.contact": "Contact",

    "cta.contact": "Get in touch",
    "cta.cv": "Download CV",

    "theme.toggle": "Toggle theme",
    "theme.dark": "Dark",
    "theme.light": "Light",

    "lang.switch": "Switch language",
    "lang.es": "Spanish",
    "lang.en": "English",

    "menu.open": "Open menu",
    "menu.close": "Close menu",

    "footer.tagline": "Built with care.",
    "footer.copyright": "Juan Cruz Robledo — Mendoza, Argentina",
    "footer.github": "GitHub",
    "footer.email": "Email",
    "footer.linkedin": "LinkedIn",

    // ───────────────────────── HERO ─────────────────────────
    "hero.eyebrow": "Backend · Applied AI · Teaching",
    "hero.headline":
      'Backend engineer.<br/><span style="color: var(--fg-3);">Agentic by methodology,</span><br/>not by shortcut.',
    "hero.sub":
      "I design and build custom solutions: web apps, management systems, automations, and AI integrations. I work with companies that need solid engineering and with people who need their idea to become a product that works.",
    "hero.credentials.label": "Roles and education",
    "hero.credentials.profesor": "Lecturer — UTN FRM",
    "hero.credentials.tutor": "Tutor — TUPSIeD UTN San Nicolás",
    "hero.credentials.tsu": "Programming Technician — UTN",

    // ───────────────────────── ABOUT ─────────────────────────
    "about.eyebrow": "About",
    "about.title": "Two practices that compound: teaching and building.",
    "about.lede":
      "I hold the Programming Technician degree from UTN (Universidad Tecnológica Nacional, Argentina). As a tutor I support students through Programming II (Java) and Programming III (React); I also teach my own modules on SDD methodology and professional AI use. In parallel I build backends in Java + Spring Boot and run my own agentic pipeline with sub-agents, OpenSpec, and persistent memory. Each practice keeps the other honest.",

    "about.teach.eyebrow": "Teach",
    "about.teach.programming.title": "Lecturer and tutor at UTN",
    "about.teach.programming.body":
      "I teach in person at UTN Facultad Regional Mendoza and support distance students at TUPSIeD UTN San Nicolás online. I follow the official curriculum: fundamentals, Java in Programming II, React in Programming III, all the way to architecture and best practices.",
    "about.teach.programming.point1":
      "Lecturer — UTN FRM Mendoza · in person.",
    "about.teach.programming.point2":
      "Tutor — TUPSIeD UTN San Nicolás · online (Aug 2025 — present).",

    "about.teach.methodology.title": "Methodology and AI in the classroom",
    "about.teach.methodology.body":
      "I built my own slide decks to cover what the traditional curriculum still does not: professional environment setup, SDD methodology applied to a real case, and AI in engineering (sub-agents, persistent memory, skills, MCP).",
    "about.teach.methodology.point1":
      "Original material: Environment setup, SDD real example, AI methodology class.",
    "about.teach.methodology.point2":
      "Open material, taught live and available asynchronously.",

    "about.build.eyebrow": "Build",
    "about.build.backend.title": "REST APIs in Java + Spring Boot",
    "about.build.backend.body":
      "I design backends with hexagonal architecture, JWT/OAuth2 auth, payment integrations (MercadoPago), and real-time communication over WebSockets. The stack I trained in at university and applied in ElBuenSabor.",
    "about.build.backend.point1":
      "Stack: Java 17, Spring Boot, MySQL, Hibernate, MapStruct, Swagger.",
    "about.build.backend.point2":
      "Featured project: ElBuenSabor — full restaurant ordering system.",

    "about.build.agentic.title": "Agentic pipeline, no shortcuts",
    "about.build.agentic.body":
      "I run my own pipeline: Claude Code as the primary agent, parallel sub-agents for research, OpenSpec (OPSX) for versioned specifications, Engram for persistent memory across sessions, and Skills/MCP to load context on demand.",
    "about.build.agentic.point1":
      "Tooling: Claude Code, sub-agents, OPSX, Engram, Skills, MCP, Stitch.",
    "about.build.agentic.point2":
      "Every decision stays documented and auditable, not improvised.",

    "about.education.eyebrow": "Education",
    "about.education.tsu.title": "Programming Technician (TSU)",
    "about.education.tsu.body":
      "Universidad Tecnológica Nacional (UTN). Degree completed — Programming Technician.",
    "about.education.bachiller.title": "High-School Diploma — Economics and Administration",
    "about.education.bachiller.body":
      "Instituto Augusto Salinas. Graduated in 2022.",

    "about.closing":
      "If you are looking for engineering rigor combined with an agentic methodology, let's talk.",

    // ───────────────────────── SKILLS ─────────────────────────
    "skills.eyebrow": "Skills",
    "skills.title": "Engineering with AI. No shortcuts.",
    "skills.lede":
      "I work with AI as the engine of an engineering pipeline, not as an autocomplete. The technical decisions stay mine; AI moves the flow. Current stack and growth direction, without selling you what I'm not yet.",

    "skills.groups.backend.title": "Backend",
    "skills.groups.frontend.title": "Frontend",
    "skills.groups.ai.title": "Applied AI",
    "skills.groups.practices.title": "Practices",

    "skills.pivot.eyebrow": "Where I'm heading",
    "skills.pivot.title": "AI Engineer — training in progress",
    "skills.pivot.body":
      "My base is Java + Spring Boot backend development. On top of that I'm focused on LLM application engineering: retrieval systems, automated quality evaluation, and multi-provider operation. The goal isn't to replace backend rigor; it's to extend it to systems with models in the critical path.",
    "skills.pivot.point.rag":
      "Production RAG: chunking, embeddings, reranking, pgvector.",
    "skills.pivot.point.evals":
      "Automated evaluation: eval harnesses, ground truth, measurable quality.",
    "skills.pivot.point.multillm":
      "Multi-provider: OpenAI, Anthropic, Azure — abstraction, cost, latency.",
    "skills.pivot.point.observability":
      "Observability and cost: traces, dashboards, per-query cost tracking.",

    // ───────────────────────── PROJECTS ─────────────────────────
    "projects.eyebrow": "Work",
    "projects.title": "Backend projects and AI tooling.",
    "projects.viewAll": "View all work",
    "projects.empty": "More work coming soon.",
    "projects.pageTitle": "Work",
    "projects.pageLede":
      "A selection of backend, frontend, and AI tooling projects. Each case covers the problem, the technical decisions, and what I learned.",

    // ───────────────────────── TEACHING (stub) ─────────────────────────
    "teaching.eyebrow": "Teaching",
    "teaching.title": "Material I teach in class.",
    "teaching.lede":
      "Slide decks I built for my students at TUPSIeD UTN and TUP UTN Mendoza. Open material, taught live and available asynchronously.",
    "teaching.empty":
      "Per-class details are coming soon. In the meantime, write to me if the material interests you.",
    "teaching.note.eyebrow": "A note",
    "teaching.note.body":
      "The decks are static HTML and run in any browser. The material is open: if you want to use it for your class or team, write to me and I'll share the sources.",

    // ───────────────────────── CONTACT ─────────────────────────
    "contact.eyebrow": "Contact",
    "contact.title": "Let's talk.",
    "contact.lede":
      "Email is the fastest way. I am also on GitHub and LinkedIn. I'm open to backend roles, consulting on agentic workflows, and teaching collaborations.",
    "contact.email": "Send email",
    "contact.github": "View GitHub",
    "contact.linkedin": "View LinkedIn",
    "contact.channel.email.label": "Email",
    "contact.channel.github.label": "GitHub",
    "contact.channel.linkedin.label": "LinkedIn",
    "contact.cv.title": "Want the full picture?",
    "contact.cv.body":
      "The CV sums up education, experience, stack, and projects in a single page.",
    "contact.meta.eyebrow": "Before you write",
    "contact.meta.body":
      "I'm based in Mendoza, Argentina (GMT-3). I reply to emails Monday through Friday within 24 hours. If your message is about a specific proposal, share the team context, role or project type, and approximate timeline. That saves a few rounds.",
  },
};

export const navItems = [
  { key: "home", path: "" },
  { key: "projects", path: "projects" },
  { key: "skills", path: "skills" },
  { key: "teaching", path: "teaching" },
  { key: "contact", path: "contact" },
] as const;

export const locales = ["es", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "es";

type Dict = Record<string, string>;

export const ui: Record<Lang, Dict> = {
  es: {
    "site.title": "Juan Cruz Robledo",
    "site.role": "Desarrollador backend. Metodología agéntica.",
    "site.description":
      "Backend Java + Spring Boot. Diseño y construyo flujos de desarrollo con sub-agentes, memoria persistente y especificaciones (SDD, OPSX).",

    "nav.home": "Inicio",
    "nav.projects": "Trabajos",
    "nav.methodology": "Metodología",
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
      "Construyo APIs en Java y Spring Boot. Trabajo con un pipeline de sub-agentes, especificaciones y memoria persistente. La IA acelera el flujo; las decisiones técnicas siguen siendo mías.",

    // ───────────────────────── ABOUT ─────────────────────────
    "about.eyebrow": "Sobre mí",
    "about.title":
      "Dos vidas que se retroalimentan: enseñar y construir.",
    "about.lede":
      "Soy Técnico Universitario en Programación por la UTN. Como tutor acompaño a estudiantes de Programación II (Java) y Programación III (React); en clase también dicto contenido propio sobre metodología SDD y uso profesional de IA. En paralelo construyo backends para producción con Java + Spring Boot y trabajo con un pipeline agéntico de sub-agentes, OpenSpec y memoria persistente. Cada práctica le pone presión a la otra.",

    "about.teach.eyebrow": "Enseño",
    "about.teach.programming.title": "Tutor de Programación II y III",
    "about.teach.programming.body":
      "Acompaño a estudiantes de la TUPSIeD UTN (modalidad a distancia, San Nicolás) y dicto clases en la TUP UTN regional Mendoza. Sigo el plan de estudios: fundamentos, Java en Programación II, React en Programación III, hasta llegar a arquitectura y buenas prácticas.",
    "about.teach.programming.point1":
      "TUPSIeD UTN San Nicolás · tutor virtual.",
    "about.teach.programming.point2":
      "TUP UTN Mendoza · clases presenciales.",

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
      "Diseño backends con arquitectura hexagonal, autenticación JWT/OAuth2, integraciones de pago (MercadoPago) y comunicación en tiempo real con WebSockets. Es el stack que vengo trabajando desde la cursada y llevé a producción.",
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

    "about.closing":
      "Si te interesa combinar ingeniería sólida con metodología agéntica sin perder rigor técnico, hablemos.",

    // ───────────────────────── METHODOLOGY ─────────────────────────
    "methodology.eyebrow": "Metodología",
    "methodology.title": "Un pipeline en lugar de un prompt.",
    "methodology.lede":
      "Tratar a la IA como un motor dentro de una pipeline de ingeniería —no como un autocomplete— cambia los resultados. Cada cambio pasa por exploración, especificaciones versionadas y sub-agentes con contexto fresco. El código sale auditado, no improvisado.",

    "methodology.pipeline.eyebrow": "Pipeline (SDD / OPSX)",
    "methodology.pipeline.explore.title": "Explore",
    "methodology.pipeline.explore.body":
      "Investigar el problema y el código existente antes de escribir nada.",
    "methodology.pipeline.propose.title": "Propose",
    "methodology.pipeline.propose.body":
      "Proponer el cambio en una página: qué, por qué, alcance.",
    "methodology.pipeline.specs.title": "Specs",
    "methodology.pipeline.specs.body":
      "Escribir las especificaciones formales del comportamiento esperado.",
    "methodology.pipeline.design.title": "Design",
    "methodology.pipeline.design.body":
      "Diseñar la solución técnica y los puntos de extensión.",
    "methodology.pipeline.tasks.title": "Tasks",
    "methodology.pipeline.tasks.body":
      "Descomponer el cambio en tareas accionables y verificables.",
    "methodology.pipeline.apply.title": "Apply",
    "methodology.pipeline.apply.body":
      "Implementar siguiendo las tareas, sin desvíos no documentados.",
    "methodology.pipeline.verify.title": "Verify",
    "methodology.pipeline.verify.body":
      "Validar contra specs, tests y revisión humana antes del merge.",

    "methodology.layers.eyebrow": "Capas que potencian el pipeline",
    "methodology.layers.subagents.tag": "PARALELISMO",
    "methodology.layers.subagents.title": "Sub-agentes paralelos",
    "methodology.layers.subagents.body":
      "El orquestador delega exploraciones e implementaciones a sub-agentes con contexto fresco. Vuelven con un resumen acotado, sin contaminar el contexto principal.",
    "methodology.layers.opsx.tag": "ESPECIFICACIONES",
    "methodology.layers.opsx.title": "OpenSpec (OPSX)",
    "methodology.layers.opsx.body":
      "Las especificaciones viven versionadas en el repo. Son el contrato de qué tiene que hacer el sistema antes de tocar el código. Cero ambigüedad cuando hay que revertir.",
    "methodology.layers.engram.tag": "MEMORIA",
    "methodology.layers.engram.title": "Engram",
    "methodology.layers.engram.body":
      "Memoria persistente entre sesiones y compactaciones. Decisiones, bugs y convenciones quedan disponibles en la próxima sesión sin re-explicar contexto.",
    "methodology.layers.skills.tag": "CONTEXTO ON-DEMAND",
    "methodology.layers.skills.title": "Skills + MCP",
    "methodology.layers.skills.body":
      "Módulos que se cargan por contexto detectado (lenguaje, framework, tarea). Reemplazan el monolito de 2400 líneas de instrucciones que contamina cada sesión.",

    "methodology.cta": "Ver metodología completa",

    // ───────────────────────── PROJECTS ─────────────────────────
    "projects.eyebrow": "Trabajos",
    "projects.title": "Backend en producción y experimentos agénticos.",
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
    "site.role": "Backend engineer. Agentic by methodology.",
    "site.description":
      "Backend Java + Spring Boot. I design and ship development workflows powered by sub-agents, persistent memory, and specs (SDD, OPSX).",

    "nav.home": "Home",
    "nav.projects": "Work",
    "nav.methodology": "Methodology",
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
      "I build production APIs in Java and Spring Boot. My workflow runs on sub-agents, written specs, and persistent memory. AI moves the pipeline; the engineering decisions stay mine.",

    // ───────────────────────── ABOUT ─────────────────────────
    "about.eyebrow": "About",
    "about.title": "Two practices that compound: teaching and building.",
    "about.lede":
      "I hold the Programming Technician degree from UTN (Universidad Tecnológica Nacional, Argentina). As a tutor I support students through Programming II (Java) and Programming III (React); I also teach my own modules on SDD methodology and professional AI use. In parallel I ship production backends in Java + Spring Boot and run my own agentic pipeline with sub-agents, OpenSpec, and persistent memory. Each practice keeps the other honest.",

    "about.teach.eyebrow": "Teach",
    "about.teach.programming.title": "Tutor for Programming II and III",
    "about.teach.programming.body":
      "I support students at TUPSIeD UTN (distance program, San Nicolás) and teach at TUP UTN Mendoza. I follow the official curriculum: fundamentals, Java in Programming II, React in Programming III, all the way to architecture and best practices.",
    "about.teach.programming.point1":
      "TUPSIeD UTN San Nicolás — virtual tutor.",
    "about.teach.programming.point2":
      "TUP UTN Mendoza — on-site instructor.",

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
      "I design backends with hexagonal architecture, JWT/OAuth2 auth, payment integrations (MercadoPago), and real-time communication over WebSockets. The stack I have been refining since university and shipped to production.",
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

    "about.closing":
      "If you are looking for engineering rigor combined with an agentic methodology, let's talk.",

    // ───────────────────────── METHODOLOGY ─────────────────────────
    "methodology.eyebrow": "Methodology",
    "methodology.title": "A pipeline, not a prompt.",
    "methodology.lede":
      "Treating AI as an engine inside an engineering pipeline — not as an autocomplete — changes the outcome. Every change goes through exploration, versioned specs, and sub-agents with fresh context. Code ships audited, not improvised.",

    "methodology.pipeline.eyebrow": "Pipeline (SDD / OPSX)",
    "methodology.pipeline.explore.title": "Explore",
    "methodology.pipeline.explore.body":
      "Investigate the problem and the existing code before writing anything.",
    "methodology.pipeline.propose.title": "Propose",
    "methodology.pipeline.propose.body":
      "Propose the change in one page: what, why, scope.",
    "methodology.pipeline.specs.title": "Specs",
    "methodology.pipeline.specs.body":
      "Write the formal specifications of expected behavior.",
    "methodology.pipeline.design.title": "Design",
    "methodology.pipeline.design.body":
      "Design the technical solution and extension points.",
    "methodology.pipeline.tasks.title": "Tasks",
    "methodology.pipeline.tasks.body":
      "Break the change into actionable, verifiable tasks.",
    "methodology.pipeline.apply.title": "Apply",
    "methodology.pipeline.apply.body":
      "Implement following the tasks, without undocumented detours.",
    "methodology.pipeline.verify.title": "Verify",
    "methodology.pipeline.verify.body":
      "Validate against specs, tests, and human review before merge.",

    "methodology.layers.eyebrow": "Layers that power the pipeline",
    "methodology.layers.subagents.tag": "PARALLELISM",
    "methodology.layers.subagents.title": "Parallel sub-agents",
    "methodology.layers.subagents.body":
      "The orchestrator delegates exploration and implementation to sub-agents with fresh context. They return with a tight summary, never polluting the main context.",
    "methodology.layers.opsx.tag": "SPECIFICATIONS",
    "methodology.layers.opsx.title": "OpenSpec (OPSX)",
    "methodology.layers.opsx.body":
      "Specifications live versioned in the repo. They are the contract of what the system must do before any code is touched. Zero ambiguity when reverting.",
    "methodology.layers.engram.tag": "MEMORY",
    "methodology.layers.engram.title": "Engram",
    "methodology.layers.engram.body":
      "Persistent memory across sessions and compactions. Decisions, bugs, and conventions stay available in the next session without re-explaining context.",
    "methodology.layers.skills.tag": "ON-DEMAND CONTEXT",
    "methodology.layers.skills.title": "Skills + MCP",
    "methodology.layers.skills.body":
      "Modules loaded by detected context (language, framework, task). They replace the 2,400-line monolith of instructions that pollutes every session.",

    "methodology.cta": "Read the full methodology",

    // ───────────────────────── PROJECTS ─────────────────────────
    "projects.eyebrow": "Work",
    "projects.title": "Production backends and agentic experiments.",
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
  { key: "methodology", path: "methodology" },
  { key: "teaching", path: "teaching" },
  { key: "contact", path: "contact" },
] as const;

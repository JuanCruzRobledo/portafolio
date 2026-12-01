import type { Lang } from "./ui";

export interface Part {
  name: string;
  note: string;
}

export interface Who {
  term: string;
  text: string;
}

export interface Step {
  name: string;
  verb: string;
  often: string;
  lead?: string;
  extra?: string;
  who: Who[];
  /** One list, or one per working mode. */
  lists: Array<{ mode?: "odd" | "sdd"; lead?: string; parts: Part[] }>;
}

/**
 * Home page and header copy; longer texts that already existed live in ui.ts.
 * The method steps follow the Active Stack team guide
 * (https://active-stack-guia-equipo.vercel.app, based on v0.9.1).
 */
export const home = {
  es: {
    header: {
      homeLabel: "Juan Cruz Robledo, inicio",
      navLabel: "Principal",
      items: [
        { id: "proyectos", label: "Proyectos" },
        { id: "metodo", label: "Método" },
        { id: "experiencia", label: "Experiencia" },
        { id: "habilidades", label: "Habilidades" },
        { id: "contacto", label: "Contacto" },
      ],
      theme: "Tema",
      menu: "Menú",
      close: "Cerrar",
      cvLabel: "Descargar CV",
    },
    skip: "Saltar a proyectos",
    hero: {
      kicker: "Yo",
      role: "Desarrollador backend e IA aplicada.",
      pitch: "Armo herramientas para desarrollar con agentes de IA y enseño este método en la UTN Mendoza.",
      place: "Profesor en la UTN Mendoza y tutor en la UTN San Nicolás · semi senior · LatAm",
      cv: "Descargar CV",
      cue: "Deslizá y mirá cómo trabajo",
      portraitAlt: "Retrato de Juan Cruz Robledo dibujado con puntos",
    },
    route: {
      label: "Recorrido de mi método",
      title: "Mi método: así trabajo cada proyecto",
      skip: "Ir a proyectos ↓",
      me: "Yo",
      back: "Volver a mi foto",
    },
    method: {
      label: "Mi método",
      who: "Quién hace qué",
      modeLabel: "Modo de trabajo",
      proof: "Un ejemplo: así se hizo este portfolio →",
    },
    steps: [
      {
        name: "Entorno",
        verb: "Preparo el agente",
        often: "Una vez",
        lead: "Lo que se instala para que el agente pueda trabajar.",
        who: [
          { term: "Qué decido yo", text: "Elijo el agente y fijo skills, reglas y permisos." },
          { term: "Con qué trabajo", text: "Claude Code como agente principal, sub-agentes en paralelo, OpenSpec, Engram, Skills/MCP y Stitch." },
        ],
        lists: [{ parts: [
          { name: "Agentes", note: "Claude Code, Codex, OpenCode y Antigravity. El instalador prepara el que elijas." },
          { name: "Skills", note: "Procedimientos que el agente consulta para una tarea concreta, como fundar un proyecto o entregar un cambio." },
          { name: "Reglas y permisos", note: "Instrucciones del agente y qué tiene permitido hacer." },
          { name: "Herramientas y MCP", note: "Engram para memoria, OpenSpec para especificaciones y Context7 para documentación por MCP." },
        ] }],
      },
      {
        name: "Proyecto",
        verb: "Defino qué construir",
        often: "Una vez por proyecto",
        lead: "Lo que se acuerda antes de programar.",
        extra: "Opcional según el proyecto: ClickUp, trabajo en equipo y memoria compartida.",
        who: [
          { term: "Qué decido yo", text: "Defino el problema y apruebo la base de conocimiento, el roadmap y el diseño." },
          { term: "Qué hace el agente", text: "Investiga, redacta los documentos y propone el orden de trabajo." },
        ],
        lists: [{ parts: [
          { name: "Investigación", note: "Problema, usuarios, restricciones y riesgos antes de construir." },
          { name: "Base de conocimiento", note: "Dominio, reglas y decisiones escritas para que cualquier agente las lea." },
          { name: "Roadmap e instrucciones", note: "El roadmap ordena el trabajo y las instrucciones fijan cómo hacerlo." },
          { name: "Diseño", note: "Sistema visual y maquetas aprobadas antes de programar la interfaz." },
        ] }],
      },
      {
        name: "Entrega",
        verb: "Implemento y verifico",
        often: "↻ En cada cambio",
        extra: "En los dos: memoria entre sesiones, subagentes, autonomía según el riesgo y verificación. Cada decisión queda documentada y auditable.",
        who: [
          { term: "Qué decido yo", text: "Acuerdo alcance y criterio de aceptación, y reviso la evidencia antes de cerrar." },
          { term: "Qué hace el agente", text: "Implementa, verifica y deja registro para la próxima sesión." },
        ],
        lists: [
          { mode: "odd", lead: "Organic Driven Development: trabajo acotado y reversible. Si crece, pasa a SDD.", parts: [
            { name: "Acordar", note: "Alcance y criterio de aceptación." },
            { name: "Implementar", note: "Se trabaja dentro de lo acordado." },
            { name: "Verificar", note: "Resultados y límites de lo comprobado." },
            { name: "Entregar", note: "Evidencia y continuidad, con un traspaso si hace falta." },
          ] },
          { mode: "sdd", lead: "Spec-Driven Development: cambios que piden un contrato escrito.", parts: [
            { name: "Explorar", note: "Entender el problema y leer el código." },
            { name: "Proponer", note: "Propuesta, especificaciones, diseño y tareas." },
            { name: "Aplicar", note: "Implementar contra lo acordado." },
            { name: "Verificar", note: "Criterios, pruebas y evidencia." },
            { name: "Archivar", note: "Cerrar el cambio y dejar vigentes las especificaciones." },
          ] },
        ],
      },
    ] as Step[],
    projects: {
      title: "Proyectos",
      role: "Mi rol:",
      case: "Ver caso →",
      facts: "Ver datos del repositorio",
      video: "Ver video",
      videos: "Ver videos",
    },
    record: {
      title: "Este portfolio",
      summary: "Rediseñado con mi método: comparé versiones y aprobé la maqueta antes de programar.",
      role: "Decisiones y aprobación · implementación con agentes · 2026",
      changes: "Ver los cambios ↗",
      repo: "Repositorio ↗",
      how: "Cómo se hizo",
      before: "Antes · me pareció genérico y lo descarté",
      beforeAlt: "Versión descartada: nombre a la izquierda y tres capas planas en un recuadro",
      after: "Después · mi retrato como protagonista",
      afterAlt: "Versión elegida: retrato en puntos en el centro y el nombre a los costados",
      rows: [
        { term: "El problema", text: "Que alguien entienda en una pantalla qué hago y pueda comprobarlo." },
        { term: "Cómo lo trabajé", text: "En modo ODD, porque es un trabajo acotado con aceptación clara." },
        { term: "Decisiones", text: "Mi retrato como protagonista, el método en tres capas y una versión plana que se lee sin 3D. Antes de programar hubo maquetas aprobadas." },
        { term: "Verificación", text: "Compilación y pruebas en Edge a varios tamaños de pantalla, con WebGL por software. Falta probar en dispositivos reales y con lector de pantalla." },
      ],
    },
    experience: {
      title: "Experiencia",
      intro: "Leer la presentación",
      jobs: [
        { when: "Presencial", title: "Profesor — UTN Facultad Regional Mendoza", text: "Clases presenciales." },
        { when: "Ago 2025 — actualidad", title: "Tutor — TUPSIeD UTN San Nicolás", text: "Modalidad virtual. Acompaño en línea siguiendo el plan de estudios: fundamentos, Java en Programación II, React en Programación III, hasta arquitectura y buenas prácticas." },
      ],
      material: "Material que dicto en clase",
      about: "De qué trata",
      deck: "Ver presentación ↗",
      note: "Las presentaciones están armadas con HTML estático y se pueden ver desde cualquier navegador. Son material abierto, dictado en clase y disponible asincrónicamente: si querés usarlas en tu cátedra o equipo, escribime y te paso los fuentes.",
      education: "Formación",
      studies: ["UTN · finalizada", "2022"],
    },
    skills: {
      applied: "Cómo lo aplico",
      backend: "APIs REST en Java + Spring Boot.",
      swagger: "También con Swagger.",
      where: "Dónde:",
      studying: "Qué estoy estudiando",
      ai: ["Claude Code", "Sub-agentes", "OpenSpec (OPSX)", "Engram", "Skills / MCP", "Stitch"],
      accessibility: "Accesibilidad",
      portfolio: "Este portfolio",
      method: "Mi método",
    },
    end: { title: "Hablemos", text: "Busco un puesto semi senior de backend con IA.", cv: "Descargar CV" },
  },
  en: {
    header: {
      homeLabel: "Juan Cruz Robledo, home",
      navLabel: "Main",
      items: [
        { id: "proyectos", label: "Work" },
        { id: "metodo", label: "Method" },
        { id: "experiencia", label: "Experience" },
        { id: "habilidades", label: "Skills" },
        { id: "contacto", label: "Contact" },
      ],
      theme: "Theme",
      menu: "Menu",
      close: "Close",
      cvLabel: "Download CV",
    },
    skip: "Skip to projects",
    hero: {
      kicker: "Me",
      role: "Backend developer, applied AI.",
      pitch: "I build tools for developing with AI agents and teach this method at UTN Mendoza.",
      place: "Lecturer at UTN Mendoza and tutor at UTN San Nicolás · mid-level · LatAm",
      cv: "Download CV",
      cue: "Scroll to see how I work",
      portraitAlt: "Portrait of Juan Cruz Robledo drawn with dots",
    },
    route: {
      label: "Walk through my method",
      title: "My method: how I work on every project",
      skip: "Skip to work ↓",
      me: "Me",
      back: "Back to my photo",
    },
    method: {
      label: "My method",
      who: "Who does what",
      modeLabel: "Working mode",
      proof: "An example: how this portfolio was made →",
    },
    steps: [
      {
        name: "Setup",
        verb: "I set up the agent",
        often: "Once",
        lead: "What gets installed so the agent can work.",
        who: [
          { term: "What I decide", text: "I pick the agent and set its skills, rules and permissions." },
          { term: "What I work with", text: "Claude Code as the main agent, parallel sub-agents, OpenSpec, Engram, Skills/MCP and Stitch." },
        ],
        lists: [{ parts: [
          { name: "Agents", note: "Claude Code, Codex, OpenCode and Antigravity. The installer prepares the one you pick." },
          { name: "Skills", note: "Procedures the agent consults for a specific task, such as founding a project or delivering a change." },
          { name: "Rules and permissions", note: "The agent's instructions and what it is allowed to do." },
          { name: "Tools and MCP", note: "Engram for memory, OpenSpec for specifications and Context7 for documentation over MCP." },
        ] }],
      },
      {
        name: "Project",
        verb: "I define what to build",
        often: "Once per project",
        lead: "What gets agreed before writing code.",
        extra: "Optional per project: ClickUp, team work and shared memory.",
        who: [
          { term: "What I decide", text: "I define the problem and approve the knowledge base, the roadmap and the design." },
          { term: "What the agent does", text: "Researches, writes the documents and proposes the order of work." },
        ],
        lists: [{ parts: [
          { name: "Research", note: "Problem, users, constraints and risks before building." },
          { name: "Knowledge base", note: "Domain, rules and decisions written down for any agent to read." },
          { name: "Roadmap and instructions", note: "The roadmap orders the work and the instructions set how to do it." },
          { name: "Design", note: "A visual system and approved mockups before the interface is coded." },
        ] }],
      },
      {
        name: "Delivery",
        verb: "I build and verify",
        often: "↻ On every change",
        extra: "In both: memory across sessions, sub-agents, autonomy based on risk, and verification. Every decision stays documented and auditable.",
        who: [
          { term: "What I decide", text: "I agree on scope and acceptance criteria, and review the evidence before closing." },
          { term: "What the agent does", text: "Implements, verifies and leaves a record for the next session." },
        ],
        lists: [
          { mode: "odd", lead: "Organic Driven Development: bounded, reversible work. If it grows, it moves to SDD.", parts: [
            { name: "Agree", note: "Scope and acceptance criteria." },
            { name: "Implement", note: "Work stays within what was agreed." },
            { name: "Verify", note: "Results and the limits of what was checked." },
            { name: "Deliver", note: "Evidence and continuity, with a handoff when needed." },
          ] },
          { mode: "sdd", lead: "Spec-Driven Development: changes that need a written contract.", parts: [
            { name: "Explore", note: "Understand the problem and read the code." },
            { name: "Propose", note: "Proposal, specifications, design and tasks." },
            { name: "Apply", note: "Implement against the agreement." },
            { name: "Verify", note: "Criteria, tests and evidence." },
            { name: "Archive", note: "Close the change and keep the specifications current." },
          ] },
        ],
      },
    ] as Step[],
    projects: {
      title: "Work",
      role: "My role:",
      case: "Read case →",
      facts: "View repository figures",
      video: "View video",
      videos: "View videos",
    },
    record: {
      title: "This portfolio",
      summary: "Redesigned with my method: I compared versions and approved the mockup before coding.",
      role: "Decisions and approval · built with agents · 2026",
      changes: "View the changes ↗",
      repo: "Repository ↗",
      how: "How it was made",
      before: "Before · it felt generic and I dropped it",
      beforeAlt: "Discarded version: name on the left and three flat layers in a box",
      after: "After · my portrait takes the lead",
      afterAlt: "Chosen version: dotted portrait in the middle with the name on both sides",
      rows: [
        { term: "The problem", text: "Someone should understand in one screen what I do and be able to check it." },
        { term: "How I worked", text: "In ODD mode, because the work is bounded and has clear acceptance." },
        { term: "Decisions", text: "My portrait as the lead, the method in three layers, and a flat version that reads without 3D. Mockups were approved before coding." },
        { term: "Verification", text: "Build and tests in Edge at several screen sizes, with software WebGL. Real devices and screen readers are still untested." },
      ],
    },
    experience: {
      title: "Experience",
      intro: "Read the introduction",
      jobs: [
        { when: "In person", title: "Lecturer — UTN Facultad Regional Mendoza", text: "In-person classes." },
        { when: "Aug 2025 — present", title: "Tutor — TUPSIeD UTN San Nicolás", text: "Online. I support students following the official curriculum: fundamentals, Java in Programming II, React in Programming III, up to architecture and best practices." },
      ],
      material: "Material I teach in class",
      about: "What it covers",
      deck: "Open deck ↗",
      note: "The decks are static HTML and run in any browser. The material is open, taught live and available asynchronously: if you want to use it for your class or team, write to me and I'll share the sources.",
      education: "Education",
      studies: ["UTN · completed", "2022"],
    },
    skills: {
      applied: "How I apply it",
      backend: "REST APIs in Java + Spring Boot.",
      swagger: "Also Swagger.",
      where: "Where:",
      studying: "What I am studying",
      ai: ["Claude Code", "Sub-agents", "OpenSpec (OPSX)", "Engram", "Skills / MCP", "Stitch"],
      accessibility: "Accessibility",
      portfolio: "This portfolio",
      method: "My method",
    },
    end: { title: "Let's talk", text: "I am looking for a mid-level backend role with AI.", cv: "Download CV" },
  },
} satisfies Record<Lang, unknown>;

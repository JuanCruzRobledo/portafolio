import type { Lang } from "./ui";

interface Part {
  name: string;
  note: string;
}

interface Layer {
  name: string;
  lead: string;
  extra?: string;
  parts?: Part[];
}

/**
 * Home page copy. The method layers follow the Active Stack team guide
 * (https://active-stack-guia-equipo.vercel.app, based on v0.9.1).
 */
export const home = {
  es: {
    skip: "Saltar a proyectos",
    menu: { projects: "Proyectos", method: "Método", skills: "Habilidades", teaching: "Enseñanza", contact: "Contacto" },
    theme: "Tema",
    cv: "Descargar CV",
    role: "Desarrollador backend e IA aplicada.",
    pitch: "Construyo herramientas para desarrollar con agentes y enseño ese método en la UTN Mendoza.",
    me: "Yo",
    pointerHint: "Mové el cursor. ",
    portraitHint: "Elegí una capa y mi retrato se convierte en mi método.",
    layerHint: "Tocá una pieza o arrastrá para girar.",
    where: ["Mendoza, Argentina", "Semi senior · LatAm"],
    flat: "Vista plana",
    full: "Vista 3D",
    center: "Centrar",
    error: "No se pudo cargar la escena 3D. La vista plana tiene el mismo contenido.",
    sceneLabel: "Qué mostrar",
    panelLabel: "Detalle de la capa",
    modeLabel: "Modo de trabajo",
    layers: [
      {
        name: "Entorno",
        lead: "Lo que se instala para que el agente pueda trabajar.",
        parts: [
          { name: "Agentes", note: "Claude Code, Codex, OpenCode y Antigravity. El instalador prepara el que elijas." },
          { name: "Skills", note: "Procedimientos que el agente consulta para una tarea concreta, como fundar un proyecto o entregar un cambio." },
          { name: "Reglas y permisos", note: "Instrucciones del agente y qué tiene permitido hacer." },
          { name: "Herramientas y MCP", note: "Engram para memoria, OpenSpec para especificaciones y Context7 para documentación por MCP." },
        ],
      },
      {
        name: "Proyecto",
        lead: "Lo que se acuerda antes de programar.",
        extra: "Opcional según el proyecto: ClickUp, trabajo en equipo y memoria compartida.",
        parts: [
          { name: "Investigación", note: "Problema, usuarios, restricciones y riesgos antes de construir." },
          { name: "Base de conocimiento", note: "Dominio, reglas y decisiones escritas para que cualquier agente las lea." },
          { name: "Roadmap e instrucciones", note: "El roadmap ordena el trabajo y las instrucciones fijan cómo hacerlo." },
          { name: "Diseño", note: "Sistema visual y maquetas aprobadas antes de programar la interfaz." },
        ],
      },
      {
        name: "Entrega",
        lead: "",
        extra: "En los dos: memoria entre sesiones, subagentes, autonomía según el riesgo y verificación.",
      },
    ] as Layer[],
    modes: {
      odd: {
        lead: "Organic Driven Development: trabajo acotado y reversible. Si crece, pasa a SDD.",
        parts: [
          { name: "Acordar", note: "Alcance y criterio de aceptación." },
          { name: "Implementar", note: "Se trabaja dentro de lo acordado." },
          { name: "Verificar", note: "Resultados y límites de lo comprobado." },
          { name: "Entregar", note: "Evidencia y continuidad, con un traspaso si hace falta." },
        ],
      },
      sdd: {
        lead: "Spec-Driven Development: cambios que piden un contrato escrito.",
        parts: [
          { name: "Explorar", note: "Entender el problema y leer el código." },
          { name: "Proponer", note: "Propuesta, especificaciones, diseño y tareas." },
          { name: "Aplicar", note: "Implementar contra lo acordado." },
          { name: "Verificar", note: "Criterios, pruebas y evidencia." },
          { name: "Archivar", note: "Cerrar el cambio y dejar vigentes las especificaciones." },
        ],
      },
    },
    projects: "Proyectos",
    method: "Método",
    methodRows: [
      { name: "Entorno", text: "Agentes (Claude Code, Codex, OpenCode, Antigravity), skills, reglas y permisos, y herramientas por MCP: Engram, OpenSpec y Context7." },
      { name: "Proyecto", text: "Investigación, base de conocimiento, roadmap, instrucciones del agente y diseño. Según el caso, ClickUp, equipo y memoria compartida." },
      { name: "Entrega", text: "ODD para trabajo acotado: acordar, implementar, verificar, entregar. SDD para cambios con contrato: explorar, proponer, aplicar, verificar, archivar. En los dos, memoria, subagentes, autonomía según el riesgo y verificación." },
    ],
    howTitle: "Cómo se hizo",
    how: [
      { term: "Modo", text: "ODD, porque es un trabajo acotado con aceptación clara." },
      { term: "Alcance", text: "Que alguien entienda en una pantalla qué hago y pueda comprobarlo." },
      { term: "Decisiones", text: "Mi retrato como protagonista, el método en tres capas y una versión plana que se lee sin 3D. Antes de programar hubo maquetas aprobadas." },
      { term: "Verificación", text: "Compilación y pruebas en Edge a varios tamaños de pantalla, con WebGL por software. Falta probar en dispositivos reales y con lector de pantalla." },
    ],
    end: { title: "Hablemos", text: "Busco un puesto semi senior de backend con IA.", write: "Escribirme" },
  },
  en: {
    skip: "Skip to projects",
    menu: { projects: "Work", method: "Method", skills: "Skills", teaching: "Teaching", contact: "Contact" },
    theme: "Theme",
    cv: "Download CV",
    role: "Backend developer, applied AI.",
    pitch: "I build tools for developing with agents, and I teach that method at UTN Mendoza.",
    me: "Me",
    pointerHint: "Move your cursor. ",
    portraitHint: "Pick a layer and my portrait turns into my method.",
    layerHint: "Tap a piece or drag to rotate.",
    where: ["Mendoza, Argentina", "Mid-level · LatAm"],
    flat: "Flat view",
    full: "3D view",
    center: "Recentre",
    error: "The 3D scene could not load. The flat view has the same content.",
    sceneLabel: "What to show",
    panelLabel: "Layer detail",
    modeLabel: "Working mode",
    layers: [
      {
        name: "Setup",
        lead: "What gets installed so the agent can work.",
        parts: [
          { name: "Agents", note: "Claude Code, Codex, OpenCode and Antigravity. The installer prepares the one you pick." },
          { name: "Skills", note: "Procedures the agent consults for a specific task, such as founding a project or delivering a change." },
          { name: "Rules and permissions", note: "The agent's instructions and what it is allowed to do." },
          { name: "Tools and MCP", note: "Engram for memory, OpenSpec for specifications and Context7 for documentation over MCP." },
        ],
      },
      {
        name: "Project",
        lead: "What gets agreed before writing code.",
        extra: "Optional per project: ClickUp, team work and shared memory.",
        parts: [
          { name: "Research", note: "Problem, users, constraints and risks before building." },
          { name: "Knowledge base", note: "Domain, rules and decisions written down for any agent to read." },
          { name: "Roadmap and instructions", note: "The roadmap orders the work and the instructions set how to do it." },
          { name: "Design", note: "A visual system and approved mockups before the interface is coded." },
        ],
      },
      {
        name: "Delivery",
        lead: "",
        extra: "In both: memory across sessions, sub-agents, autonomy based on risk, and verification.",
      },
    ] as Layer[],
    modes: {
      odd: {
        lead: "Organic Driven Development: bounded, reversible work. If it grows, it moves to SDD.",
        parts: [
          { name: "Agree", note: "Scope and acceptance criteria." },
          { name: "Implement", note: "Work stays within what was agreed." },
          { name: "Verify", note: "Results and the limits of what was checked." },
          { name: "Deliver", note: "Evidence and continuity, with a handoff when needed." },
        ],
      },
      sdd: {
        lead: "Spec-Driven Development: changes that need a written contract.",
        parts: [
          { name: "Explore", note: "Understand the problem and read the code." },
          { name: "Propose", note: "Proposal, specifications, design and tasks." },
          { name: "Apply", note: "Implement against the agreement." },
          { name: "Verify", note: "Criteria, tests and evidence." },
          { name: "Archive", note: "Close the change and keep the specifications current." },
        ],
      },
    },
    projects: "Work",
    method: "Method",
    methodRows: [
      { name: "Setup", text: "Agents (Claude Code, Codex, OpenCode, Antigravity), skills, rules and permissions, and tools over MCP: Engram, OpenSpec and Context7." },
      { name: "Project", text: "Research, knowledge base, roadmap, agent instructions and design. When needed, ClickUp, team mode and shared memory." },
      { name: "Delivery", text: "ODD for bounded work: agree, implement, verify, deliver. SDD for changes with a contract: explore, propose, apply, verify, archive. In both: memory, sub-agents, autonomy based on risk, and verification." },
    ],
    howTitle: "How it was made",
    how: [
      { term: "Mode", text: "ODD, because the work is bounded and has clear acceptance." },
      { term: "Scope", text: "Someone should understand in one screen what I do and be able to check it." },
      { term: "Decisions", text: "My portrait as the lead, the method in three layers, and a flat version that reads without 3D. Mockups were approved before coding." },
      { term: "Verification", text: "Build and tests in Edge at several screen sizes, with software WebGL. Real devices and screen readers are still untested." },
    ],
    end: { title: "Let's talk", text: "I am looking for a mid-level backend role with AI.", write: "Email me" },
  },
} satisfies Record<Lang, unknown>;

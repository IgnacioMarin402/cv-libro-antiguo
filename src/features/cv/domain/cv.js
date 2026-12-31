// The CV itself, as data: everything the book prints and, later, the plain
// HTML version (with its PDF) is built from. One place to edit when the CV
// changes.
//
// Contact is LinkedIn and GitHub only, on purpose: the site is public, and
// a phone number or an e-mail in it would be read by every scraper.

export const PERSON = {
  name: 'Ignacio Marín Soto',
  role: 'Desarrollador Full Stack Senior',
  org: 'Correos de Chile',
  place: 'Chile · Remoto',
  links: [
    { label: 'LinkedIn', text: 'linkedin.com/in/ignacio-marín-soto' },
    { label: 'GitHub', text: 'github.com/IgnacioMarin402' },
  ],
}

// In his own words, a note to whoever opens the book.
export const INTRO = [
  'Mi nombre es Ignacio, y esto fue hecho con mucho cariño y paciencia. Quise mostrar una experiencia de presentación distinta.',
  'Elegí cuidadosamente las cosas que ves acá, porque les tengo mucho aprecio. Me gustan las cosas fantasiosas, y creo que combinarlas con lo que aprecio es otra forma de darme a conocer.',
  '¡Espero que sea de tu agrado!',
]

export const PROFILE =
  'Soy desarrollador full stack senior, con 6 años de experiencia y foco en backend. Trabajo sobre todo con NestJS y TypeScript: diseño arquitecturas limpias, proceso grandes volúmenes en segundo plano e integro sistemas legados. En frontend uso React y Next.js. Llevo tres años en el ecosistema de Correos de Chile, donde construí la arquitectura base de una plataforma logística que hoy usan 18 desarrolladores y equipos externos. Ahora me dedico a que esa plataforma escale y a ordenar cómo desarrolla el equipo, con Spec-Driven Development e IA.'

export const STACK = [
  { label: 'Backend', text: 'NestJS · Node.js · TypeScript · Express · TypeORM · APIs REST · SOAP · Laravel · PHP' },
  { label: 'Frontend', text: 'React · Next.js (SSR) · React Query · Zustand · React Hook Form · Zod · MUI' },
  {
    label: 'Datos',
    text: 'PostgreSQL · MySQL · Modelado de datos · Migraciones · Concurrencia y optimización de consultas · Strapi (headless CMS)',
  },
  {
    label: 'Arquitectura',
    text: 'Hexagonal (Ports & Adapters) · Clean Architecture · Microservicios · Monorepo (Turborepo) · Patrón Outbox · Circuit Breaker',
  },
  {
    label: 'Prácticas',
    text: 'Spec-Driven Development · Testing con Jest y Playwright · SonarQube · Code Reviews · Git Flow · Conventional Commits',
  },
  { label: 'Infra y obs.', text: 'Docker · S3 · Keycloak · GitHub Actions · Cloudflare Workers · Loki · Grafana · Winston' },
  { label: 'IA', text: 'Claude Code (skills, subagentes, hooks, plugins y MCP) · GitHub Copilot · Cursor' },
]

// Newest first. `note` is the one line of context under the role; `stack`
// closes the entry.
export const EXPERIENCE = [
  {
    role: 'Desarrollador Full Stack Senior',
    org: 'Correos de Chile',
    dates: 'sept. 2026 – actualidad',
    place: 'Remoto',
    note: 'Conecta Logístico, plataforma de gestión logística de Correos de Chile, y la base técnica común para sus proyectos.',
    bullets: [
      'Junté los arquetipos de backend (NestJS) y frontend (Next.js) en un solo monorepo con Turborepo, para que los proyectos nuevos partan de la misma base. ESLint cuida la arquitectura hexagonal en cada commit, antes de cada push se exige un mínimo de 98% de cobertura unitaria y los flujos completos se prueban con Playwright.',
      'Definí cómo trabaja el equipo con Spec-Driven Development y Claude Code: primero la spec y sus riesgos, después el plan y al final el código, todo versionado en git. Mantengo documentos por área de negocio que explican cómo funciona hoy el sistema, y estoy sumando un agente que compara cada cambio con su spec.',
      'Rediseñé las cargas masivas para que los archivos grandes no agoten la memoria: se guardan en S3, se leen por partes y se procesan en segundo plano con reintentos. Las probé con 500 mil registros por archivo.',
      'Resolví problemas de producción que aparecieron con el volumen, como deadlocks entre jobs y consultas lentas que recorrían todo el historial de eventos.',
      'Conecté la plataforma con un sistema legado vía SOAP: si un envío solo existe allá, se importa cuando se necesita. Así se puede reemplazar ese sistema sin frenar la operación. Incluyó cambios en backend, frontend y la API de puntos de venta.',
      'Desarrollé el motor que genera los códigos de envío internacionales (estándar UPU S10) y un módulo de despacho que arma guías a partir de archivos masivos.',
      'Reemplacé al líder técnico durante sus vacaciones, unas tres semanas: coordiné un equipo de 3 personas, asigné tareas y decidí qué cambios pasaban a producción. También levanto requerimientos con stakeholders.',
    ],
    stack: 'NestJS · Next.js · TypeScript · TypeORM · PostgreSQL · Turborepo · Playwright · S3 · SOAP · Docker · Claude Code',
  },
  {
    role: 'Analista Senior',
    org: 'Consultora Cima',
    dates: 'oct. 2025 – sept. 2026',
    place: 'Remoto',
    note: 'Backend y frontend en Conecta Logístico: construcción de la base de la plataforma.',
    bullets: [
      'Impulsé el proyecto base con NestJS y arquitectura hexagonal (ports & adapters), sobre el que hoy trabajan 18 desarrolladores y equipos externos, y lideré sus estándares de clean code con code reviews.',
      'Diseñé la trazabilidad de los envíos: modelo de datos, máquina de estados y migraciones. Los eventos se notifican con patrón Outbox, para que registrar un evento no dependa de que su notificación salga bien.',
      'Diseñé una base reutilizable para los jobs programados, con reintentos, lotes y bloqueo por concurrencia. Hoy la usan 7 jobs.',
      'Implementé 6 integraciones HTTP (9 endpoints) entre la plataforma y otros microservicios. En el monorepo de microservicios agregué un circuit breaker genérico (opossum), para que un servicio externo caído no deje esperando al resto.',
      'Configuré Keycloak y el flujo de login, y protegí los endpoints con autorización por roles (RBAC).',
      'Desarrollé pantallas en Next.js con server-side rendering y una paginación por cursor reutilizable, con scroll infinito.',
    ],
    stack: 'NestJS · Next.js · TypeScript · TypeORM · PostgreSQL · Docker · Keycloak · Patrón Outbox · Circuit Breaker (opossum)',
  },
  {
    role: 'Desarrollador de TI',
    org: 'Correos de Chile',
    dates: 'dic. 2024 – oct. 2025',
    place: 'Remoto',
    note: 'Full stack en Portal Empresa y su ecosistema (7 proyectos), plataforma de autoatención para clientes empresariales.',
    bullets: [
      'Desarrollé funcionalidades end-to-end en React: creación y eliminación de envíos, listados y formularios, integradas con el backend y otros microservicios, como facturación.',
      'Participé en la refactorización del frontend con hooks, React Query, Zustand y validación con Zod.',
      'Propuse e inicié la migración del middleware de Express a NestJS, aplicando Clean Architecture.',
      'Integré Strapi como headless CMS y configuré observabilidad con Winston y Loki para trazar logs entre ambientes.',
    ],
    stack: 'React · React Query · Zustand · Zod · Node.js · Express · NestJS · Strapi · Winston · Loki',
  },
  {
    role: 'Analista Programador',
    org: 'Anticipa S.A.',
    dates: 'feb. 2024 – nov. 2024',
    place: 'Remoto',
    note: 'Backend en Conecta POS, plataforma de puntos de venta de Correos de Chile.',
    bullets: [
      'Diseñé y desarrollé APIs REST con NestJS bajo arquitectura hexagonal e integré servicios externos vía SOAP y REST, incluyendo sistemas legacy.',
      'Desarrollé un microservicio de auditoría para trazar las requests hacia procesos SAP.',
      'Implementé observabilidad con Loki y Grafana, y pruebas unitarias con Jest alcanzando 85% de cobertura.',
    ],
    stack: 'NestJS · TypeScript · PostgreSQL · Jest · SOAP · Loki · Grafana · Microservicios',
  },
  {
    role: 'Ingeniero de Soporte Senior',
    org: 'Holdco Networks',
    dates: 'dic. 2023 – feb. 2024',
    place: 'Remoto',
    note: 'Desarrollo y mantención de aplicaciones internas para optimización de procesos operativos.',
    bullets: [
      'Desarrollé aplicaciones full stack con React.js y Laravel, desde diseño hasta despliegue.',
      'Implementé un sistema IVR para automatizar la atención de llamados.',
      'Refactoricé y corregí código heredado en múltiples proyectos del área.',
    ],
    stack: 'React.js · Laravel · PHP · Bases de datos · IVR',
  },
  {
    role: 'Ingeniero de Soporte (Inicial → Senior)',
    org: 'Mundo Pacífico',
    dates: 'sept. 2022 – nov. 2023',
    note: 'Área de I+D+i. Ascenso a nivel senior tras un año en el rol.',
    bullets: [
      'Automaticé la eliminación masiva de registros del CRM y otras tareas recurrentes mediante scripts y Crontab, procesando hasta cientos de miles de registros por ejecución.',
      'Investigué y refactoricé código del CRM (acceso a clientes, reclamos), proponiendo mejoras al flujo del equipo de soporte.',
      'Diagnostiqué y resolví incidencias en bases de datos y sistemas productivos, y documenté 7 procedimientos recurrentes que redujeron el tiempo de resolución.',
    ],
    stack: 'JavaScript · Crontab · SQL · CRM',
  },
  {
    role: 'Programador Junior',
    org: 'Muss SPA',
    dates: 'oct. 2020 – jun. 2021',
    note: 'Desarrollo de aplicación web para el holding ASIVA (sitio público, intranet y reportes). Inicio como practicante.',
    bullets: [
      'Implementé módulos con Laravel, Inertia.js y Vue.js bajo arquitectura MVC, incluyendo un editor de texto para el sitio público.',
      'Diseñé y consumí endpoints con MySQL como capa de datos; trabajé con ORM y migraciones.',
    ],
    stack: 'Laravel · Inertia.js · Vue.js · MySQL · PHP',
  },
  {
    role: 'Desarrollador Web',
    org: 'Betech LTDA',
    dates: 'dic. 2019 – mar. 2020',
    note: 'Construí de extremo a extremo una aplicación web de monitoreo y medición hidráulica de estanques (PHP, JavaScript, jQuery, MySQL), desde el levantamiento de requerimientos hasta la puesta en marcha, reemplazando el registro en papel por monitoreo autónomo.',
  },
  {
    role: 'Práctica Profesional',
    org: 'ARAUCO',
    dates: 'ene. 2019 – mar. 2019',
    note: 'Automaticé 3 reportes operacionales en Excel con macros y VBA, reduciendo su elaboración de 8 horas a 10 minutos en promedio.',
  },
  {
    role: 'Ayudante de Cátedra',
    org: 'Duoc UC',
    dates: 'ago. 2017 – dic. 2017',
    note: 'Apoyo académico en Programación Orientada a Objetos II (Java): resolución de ejercicios con estudiantes y revisión de código junto al docente.',
  },
]

// The first one links to its code, not to itself: whoever reads it here is
// already on the site.
export const PROJECTS = [
  {
    name: 'CV interactivo en 3D',
    link: 'github.com/IgnacioMarin402/cv-libro-antiguo',
    bullets: [
      'Mi CV como un libro que se hojea en una escena 3D, con versión HTML imprimible. React, Three.js y React Three Fiber, desplegado en Cloudflare Workers con base de datos D1.',
    ],
  },
  {
    name: 'Spec-Flow Plugin',
    link: 'github.com/IgnacioMarin402/spec-flow-plugin',
    bullets: [
      'Plugin open source para Claude Code: una feature se daba por terminada solo cuando un test ejecutado demostraba cada requisito de su spec. Lo cerré en dic. 2026, porque los modelos actuales ya no necesitan gran parte de esa orquestación.',
    ],
  },
]

export const MENTORING = {
  title: 'Mentoría técnica a desarrolladores junior',
  note: 'Iniciativa personal · Sesiones semanales',
  text: 'Enseño arquitectura hexagonal (ports & adapters) y NestJS, desde fundamentos hasta implementación práctica, con ejercicios guiados y revisión de código.',
}

export const TALK = {
  title: 'Charla interna sobre IA aplicada al desarrollo',
  note: 'Correos de Chile · 2026',
}

export const EDUCATION = [
  { title: 'Diplomado en Arquitectura de Software', place: 'Universidad Autónoma de Chile', dates: '2025' },
  { title: 'Ingeniero en Informática', place: 'Duoc UC', dates: '2016 – 2019' },
]

export const LANGUAGES = [
  { label: 'Español', text: 'Nativo' },
  { label: 'Inglés', text: 'B2' },
]

export const CERTIFICATIONS = [
  'MTA 98-361 — Software Development Fundamentals (C#), Microsoft',
  'Arquitecturas Limpias para Desarrollo de Software — Platzi, 2025',
  'Claude Code 101 — Anthropic, 2026',
  'Claude 101 — Anthropic, 2026',
]

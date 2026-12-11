/**
 * ────────────────────────────────────────────────────────────────────────────
 *  FUENTE ÚNICA DE CONTENIDO DEL CV
 *  VERSIÓN GENERAL: Full-Stack / Backend con IA, integraciones y operación en
 *  producción. Pensada para portales donde solo se carga un CV (por ejemplo,
 *  elempleo): cubre la mayoría de ofertas de desarrollo sin enfocarse en una.
 *  Para usarla, copia su contenido a cv.ts y descarga el PDF desde /cv?print.
 *
 *  Los comentarios "TODO" marcan puntos que debes confirmar o completar con
 *  información real. No agregues nada que no puedas respaldar en entrevista.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Nicolás Rodríguez',
  role: 'Ingeniero de Software Full-Stack',
  tagline: 'React · TypeScript · Python · Node.js · PHP · PostgreSQL · APIs · Integración de IA · Docker y CI/CD',
  location: 'Paipa, Boyacá, Colombia',
  email: 'dev.nicolasrodriguez@gmail.com',
  phone: '+57 320 721 1712',
  github: 'https://github.com/NicolasSRC',
  linkedin: 'https://www.linkedin.com/in/dev-nicolas-rodriguez',
  photo: '/profile.png',
  cvPdf: '/cv?print',
  summary:
    'Ingeniero de Software full-stack con más de 7 años de experiencia desarrollando, manteniendo y operando sistemas en producción. Trabajo con React, TypeScript y Next.js en frontend, y con Python (Django y Flask), PHP (Laravel) y Node.js (NestJS) en backend, con bases de datos PostgreSQL, MySQL y NoSQL. He desarrollado un ERP con CI/CD, modernizado aplicaciones existentes, administrado servidores Linux y resuelto caídas en producción, e integrado asistentes de IA con herramientas y RAG sencillos en más de 100 sitios con mi estudio, CodeNova Studio. Autónomo, con interés en arquitectura de software, automatización e IA aplicada.',
  // TODO: si tu inglés es suficiente para leer documentación técnica, puedes agregar una línea de idiomas (hoy no está en el CV).
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: 'Desarrollador Freelance · Fundador de CodeNova Studio',
    company: 'CodeNova Studio',
    period: 'Enero 2026 — Actualidad',
    current: true,
    highlights: [
      'Fundé CodeNova Studio y entregué de forma autónoma más de 100 sitios web profesionales con Next.js, React, TypeScript y Tailwind CSS, desplegados en Vercel.',
      'Integración de asistentes de IA con herramientas (consultan datos y llaman servicios) y soluciones RAG sencillas, conectados a un modelo de lenguaje por API.',
      'Automatización de flujos con n8n en proyectos personales.',
      'Uso de herramientas de IA para programar, validando la calidad del código generado.',
      'Gestión integral de cada proyecto: requerimientos, desarrollo, despliegue y soporte.',
    ],
    tags: ['React', 'Next.js', 'TypeScript', 'IA', 'Agentes', 'RAG', 'n8n', 'Vercel'],
  },
  {
    role: 'Ingeniero de Desarrollo de Software',
    company: 'Armorum VU-SGDEA',
    period: 'Noviembre 2024 — Actualidad',
    current: true,
    highlights: [
      'Desarrollo de aplicaciones web y móviles (más de 1 año con React en móvil), incluida una app con escáner de documentos integrada con web services.',
      'Desarrollo de un proyecto ERP con pipelines de CI/CD programados (Jenkins), y plataformas de gestión empresarial y automatización de procesos.',
      'Modernización y evolución de aplicaciones existentes en producción, sin afectar su funcionalidad.',
      'Administración de servidores Linux con Apache, crons y servicios; diagnóstico y recuperación ante múltiples caídas (Apache, repositorio documental Alfresco y servicios), en instancias de hasta 100–200 usuarios concurrentes.',
      'Integración de APIs y servicios externos; autenticación y control de acceso con JWT, sesiones y OAuth.',
      'Diseño, modelado y optimización de bases de datos SQL y NoSQL, con procedimientos almacenados y caché.',
      'Pruebas unitarias con PHPUnit y pruebas básicas en JavaScript; Git, Docker y Scrum en equipos multidisciplinarios.',
      // TODO: confirma los periodos del ERP, la modernización y la administración de servidores (si fueron en 2019–2023, muévelos al cargo de Full-Stack).
      // TODO: agrega un dato concreto de la modernización (qué había antes, qué cambiaste, qué resultado dio).
    ],
    tags: ['ERP', 'Linux', 'Docker', 'CI/CD', 'Jenkins', 'OAuth', 'PostgreSQL', 'React', 'Scrum'],
  },
  {
    role: 'Ingeniero de Desarrollo',
    company: 'Synergo Action Center (Chile)',
    period: 'Octubre 2023 — Agosto 2024',
    highlights: [
      'Desarrollo de APIs y aplicaciones en Laravel 10.x+ con arquitectura de microservicios para garantizar escalabilidad y mantenibilidad.',
      'Workers de colas para procesar la carga generada por la cantidad de clientes y usuarios.',
      'Análisis de prerrequisitos y diseño de bases de datos escalables aplicando SOLID y patrones de diseño.',
      'Levantamiento y documentación de requerimientos técnicos.',
      'Interfaces con React, Livewire y Tailwind CSS; pruebas unitarias con PHPUnit.',
    ],
    tags: ['Laravel 10+', 'Microservicios', 'Colas y workers', 'SOLID', 'React', 'PHPUnit'],
  },
  {
    role: 'Desarrollador Full-Stack',
    company: 'Armorum VU-SGDEA',
    period: 'Junio 2019 — Octubre 2023',
    highlights: [
      'Diseño y desarrollo de APIs con Python (Django) y Vue.js, con comunicación eficiente y segura entre front-end y back-end.',
      'Desarrollo y mantenimiento de aplicaciones web con PHP en múltiples versiones (de la 5.x a la 8.x), JavaScript, jQuery y Ajax, bajo metodología Scrum.',
      'Análisis, diseño y desarrollo de bases de datos relacionales (MySQL, PostgreSQL).',
      'Implementación e integración de APIs de Google.',
    ],
    tags: ['Python', 'Django', 'PHP 5–8', 'Vue.js', 'JavaScript', 'MySQL', 'PostgreSQL', 'Scrum'],
  },
];

/** Skills agrupadas por categoría, ordenadas según relevancia general. */
export const skillGroups: { category: string; items: string[] }[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vue.js', 'Angular (proyectos personales)'] },
  { category: 'Backend & APIs', items: ['Python', 'Django', 'Flask', 'Node.js', 'NestJS', 'PHP', 'Laravel', 'APIs REST', 'OAuth', 'JWT', 'Microservicios'] },
  { category: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'Procedimientos almacenados', 'NoSQL', 'Redis', 'Prisma'] },
  { category: 'IA & automatización', items: ['Integración de LLMs por API', 'Agentes con herramientas', 'RAG', 'n8n (proyectos personales)', 'Automatización de procesos', 'Colas y workers'] },
  { category: 'Infraestructura & DevOps', items: ['Linux', 'Apache', 'Docker', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Vercel', 'Recuperación ante fallos'] },
  { category: 'Arquitectura & calidad', items: ['Principios SOLID', 'Patrones de diseño', 'Pruebas unitarias y e2e', 'Documentación técnica', 'Git', 'GitHub', 'Scrum'] },
];

export type ProjectRepo = {
  label: string;
  url: string;
  description: string;
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  year: string;
  status: string;
  stack: string[];
  repos: ProjectRepo[];
  demo?: string;
  deploy: string;
  metrics: { value: string; label: string }[];
  features: string[];
};

export const studio = {
  name: 'CodeNova Studio',
  tagline: 'Desarrollo Web Profesional con IA',
  url: 'https://codenova.studio',
  description:
    'Mi estudio de desarrollo freelance. Más de 100 sitios en producción construidos con Next.js, React y TypeScript, desplegados en Vercel e integrados con un asistente de IA propio.',
  stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'IA / Agentes', 'Vercel'],
};

export const projects: Project[] = [
  {
    id: 'comanda',
    name: 'Comanda',
    tagline: 'Gestión de restaurantes en tiempo real',
    description:
      'Plataforma multi-restaurante para gestionar cartas, mesas, pedidos y cuentas. API en NestJS con PostgreSQL, Prisma y Docker; frontend en React con actualizaciones en tiempo real (SSE), reportes y auditoría. 142 pruebas automatizadas (83 unitarias y 59 e2e) y CI en GitHub Actions.',
    category: 'Full-Stack',
    year: '2025',
    status: 'Producción · frontend y API en vivo',
    stack: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Docker',
      'React',
      'Vite',
      'TanStack Query',
      'Tailwind CSS',
      'GitHub Actions',
    ],
    repos: [
      {
        label: 'comanda-api',
        url: 'https://github.com/NicolasSRC/comanda-api',
        description: 'API NestJS con Prisma, autenticación JWT y pruebas unitarias y e2e.',
      },
      {
        label: 'comanda-web',
        url: 'https://github.com/NicolasSRC/comanda-web',
        description: 'Frontend React + Vite con TanStack Query y actualizaciones por SSE.',
      },
    ],
    demo: 'https://comanda-web-sooty.vercel.app/',
    deploy:
      'Frontend en Vercel (https://comanda-web-sooty.vercel.app) y API NestJS en Render (https://comanda-api-gzq8.onrender.com) con PostgreSQL. El Dockerfile aplica migraciones al arrancar; CORS y variables de entorno se configuran por separado.',
    metrics: [
      { value: '142', label: 'pruebas' },
      { value: '2', label: 'repos' },
      { value: 'SSE', label: 'tiempo real' },
      { value: 'Docker', label: 'despliegue' },
    ],
    features: [
      'Cartas, mesas, pedidos y cuentas por restaurante con aislamiento de datos.',
      'Actualizaciones en tiempo real con Server-Sent Events para cocina y sala.',
      'Autenticación con JWT, refresh tokens y control de acceso por rol.',
      'Reportes, auditoría y CI con pruebas unitarias y e2e en GitHub Actions.',
    ],
  },
  {
    id: 'recetario',
    name: 'Recetario con IA',
    tagline: 'Videos de cocina convertidos en recetas',
    description:
      'Monorepo con frontend Next.js y backend FastAPI que procesa videos de recetas: extrae audio, transcribe con Whisper, lee texto en pantalla con Tesseract y organiza los ingredientes y pasos en una base PostgreSQL.',
    category: 'IA',
    year: '2025',
    status: 'Repo público · En evolución',
    stack: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'Redis',
      'Whisper',
      'Tesseract',
      'ffmpeg',
      'Docker',
    ],
    repos: [
      {
        label: 'Recetario',
        url: 'https://github.com/NicolasSRC/Recetario',
        description: 'Monorepo con frontend Next.js y backend FastAPI + pipeline de IA.',
      },
    ],
    deploy:
      'Frontend Next.js en Vercel; backend FastAPI con ffmpeg, Tesseract y Whisper en Render, Railway o Fly.io, junto a PostgreSQL y Redis. Vercel no incluye esos binarios ni workers de larga duración.',
    metrics: [
      { value: 'IA', label: 'pipeline' },
      { value: 'Video', label: 'ingesta' },
      { value: 'OCR', label: 'texto' },
      { value: 'Docker', label: 'backend' },
    ],
    features: [
      'Ingesta de video con extracción de audio y transcripción automática.',
      'Lectura de texto en pantalla (OCR) para capturar ingredientes y cantidades.',
      'Pipeline con workers y Redis para procesar tareas sin bloquear la API.',
      'Recetas estructuradas y consultables desde el frontend Next.js.',
    ],
  },
  {
    id: 'sistem-inventario',
    name: 'Sistema de Inventario',
    tagline: 'Control de stock, entradas y salidas',
    description:
      'Aplicación Flask para administrar productos, movimientos de inventario y alertas de stock. Modelo relacional con SQLAlchemy, vistas de consulta y preparación para desplegarse con PostgreSQL en producción.',
    category: 'Backend',
    year: '2024',
    status: 'Repo público',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'PostgreSQL', 'Gunicorn', 'Docker'],
    repos: [
      {
        label: 'Sistem-Inventario',
        url: 'https://github.com/NicolasSRC/Sistem-Inventario',
        description: 'Aplicación Flask con SQLAlchemy para productos y movimientos.',
      },
    ],
    deploy:
      'Flask + Gunicorn en Render, Railway o PythonAnywhere, con PostgreSQL administrado. En Vercel el sistema de archivos es efímero y SQLite no conserva los datos.',
    metrics: [
      { value: 'Flask', label: 'backend' },
      { value: 'CRUD', label: 'inventario' },
      { value: 'SQL', label: 'datos' },
      { value: 'Docker', label: 'local' },
    ],
    features: [
      'Alta, edición y baja de productos con stock mínimo y alertas.',
      'Registro de entradas y salidas con historial de movimientos.',
      'Consultas y reportes sobre existencias por producto y categoría.',
      'Estructura lista para migrar de SQLite a PostgreSQL en producción.',
    ],
  },
  {
    id: 'codenova',
    name: 'CodeNova Studio',
    tagline: 'Desarrollo web profesional con IA',
    description:
      'Mi estudio de desarrollo freelance: más de 100 sitios en producción para restaurantes, hoteles, cafés y clínicas, construidos con Next.js, React y TypeScript, desplegados en Vercel e integrados con un asistente de IA propio.',
    category: 'Frontend',
    year: '2024 — Actualidad',
    status: 'Emprendimiento propio · 100+ sitios',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'IA / Agentes', 'Vercel'],
    repos: [],
    demo: 'https://codenova.studio',
    deploy:
      'Next.js en Vercel con dominio propio y despliegue continuo desde GitHub. Cada sitio se genera, revisa y publica de forma automatizada.',
    metrics: [
      { value: '100+', label: 'sitios' },
      { value: 'IA', label: 'asistentes' },
      { value: '100%', label: 'responsive' },
      { value: 'Vercel', label: 'deploy' },
    ],
    features: [
      'Sitios modernos, responsivos y optimizados para conversión.',
      'Asistente de IA propio integrado en cada negocio.',
      'Despliegue continuo en Vercel con dominio y SEO configurados.',
      'Gestión integral: prospección, diseño, desarrollo y soporte.',
    ],
  },
];

export const education = [
  {
    title: 'Ingeniería de Software',
    place: 'Politécnico Grancolombiano',
    detail: 'Estudiante de últimos semestres · Graduación estimada: abril 2027',
  },
  {
    title: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información',
    place: 'Servicio Nacional de Aprendizaje (SENA)',
    detail: 'Finalización: 2021',
  },
];

export type Certification = {
  title: string;
  place: string;
  detail: string;
  credentialId?: string;
  skills?: string[];
  url?: string;
};

export const certifications: Certification[] = [
  {
    title: 'Multi-Agent Systems and Orchestration',
    place: 'Microsoft',
    detail: 'Julio 2026',
  },
  {
    title: 'Python University',
    place: 'Udemy',
    detail: 'Julio 2025',
    skills: ['Python', 'Django REST framework'],
  },
  {
    title: 'Curso de Docker',
    place: 'Platzi',
    detail: 'Abril 2025',
    credentialId: '351a475e-49b4-48a4-81d8-7ef3f85a5057',
    skills: ['Docker'],
  },
  {
    title: 'Domina Python: FastAPI',
    place: 'LinkedIn',
    detail: 'Abril 2025',
    skills: ['FastAPI'],
  },
  {
    title: 'Diplomado en Habilidades de Programación (Desarrollo de apps móviles)',
    place: 'MinTIC · Universidad Nacional de Colombia',
    detail: '2022',
  },
];
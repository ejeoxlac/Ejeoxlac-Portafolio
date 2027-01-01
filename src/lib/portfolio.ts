const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Foto de perfil (PNG sin fondo, alta resolución). */
export const PROFILE_IMAGE = `${assetBase}/images/bill-profile.png`

export type SkillLevel = 'high' | 'medium' | 'basic'

export const SKILLS = [
  { id: 'git', level: 'high' as const, pct: 90 },
  { id: 'softwareInstall', level: 'high' as const, pct: 90 },
  { id: 'equipmentMaintenance', level: 'high' as const, pct: 90 },
  { id: 'organizational', level: 'high' as const, pct: 85 },
  { id: 'python', level: 'medium' as const, pct: 65 },
  { id: 'sql', level: 'medium' as const, pct: 65 },
  { id: 'docker', level: 'medium' as const, pct: 60 },
  { id: 'proxmox', level: 'medium' as const, pct: 60 },
  { id: 'office', level: 'medium' as const, pct: 60 },
  { id: 'customerService', level: 'medium' as const, pct: 55 },
  { id: 'csharp', level: 'basic' as const, pct: 35 },
]

export type TechCategory =
  | 'language'
  | 'web'
  | 'library'
  | 'framework'
  | 'database'
  | 'documentation'
  | 'design'
  | 'tool'
  | 'os'

export type Technology = {
  name: string
  icon: string
  category: TechCategory
}

const TECH_ITEMS: Technology[] = [
  {
    name: 'Python',
    category: 'language',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'Java',
    category: 'language',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  },
  {
    name: 'C#',
    category: 'language',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
  },
  {
    name: 'SQL',
    category: 'language',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'JavaScript',
    category: 'language',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'HTML5',
    category: 'web',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    category: 'web',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'Tailwind CSS',
    category: 'web',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'Pandas',
    category: 'library',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
  },
  {
    name: 'Matplotlib',
    category: 'library',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg',
  },
  {
    name: 'React',
    category: 'library',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    category: 'framework',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  },
  {
    name: 'NestJS',
    category: 'framework',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg',
  },
  {
    name: 'Docker',
    category: 'tool',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'MySQL',
    category: 'database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'SQLite',
    category: 'database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg',
  },
  {
    name: 'PostgreSQL',
    category: 'database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Microsoft SQL Server',
    category: 'database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
  },
  {
    name: 'Blender',
    category: 'design',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg',
  },
  {
    name: 'Krita',
    category: 'design',
    icon: 'https://cdn.simpleicons.org/krita/3BABFF',
  },
  {
    name: 'XAMPP',
    category: 'tool',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg',
  },
  {
    name: 'Git',
    category: 'tool',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'Obsidian',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/obsidian/7C3AED',
  },
  {
    name: 'GitHub',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/github/FFFFFF',
  },
  {
    name: 'VS Code',
    category: 'tool',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  },
  {
    name: 'NPM',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/npm/CB3837',
  },
  {
    name: 'PNPM',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/pnpm/F69220',
  },
  {
    name: 'Vercel',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/vercel/FFFFFF',
  },
  {
    name: 'Coolify',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/coolify/7C3AED',
  },
  {
    name: 'Cursor',
    category: 'tool',
    icon: 'https://cdn.simpleicons.org/cursor/FFFFFF',
  },
  {
    name: 'Windows',
    category: 'os',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows11/windows11-original.svg',
  },
  {
    name: 'Linux',
    category: 'os',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
  },
  {
    name: 'Proxmox',
    category: 'os',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/debian/debian-original.svg',
  },
]

export const TECH_STACK: Technology[] = TECH_ITEMS

export const TECH_STACK_GROUPS = [
  { id: 'languages', categories: ['language'] },
  { id: 'web', categories: ['web'] },
  { id: 'libraries', categories: ['library'] },
  { id: 'frameworks', categories: ['framework'] },
  { id: 'databases', categories: ['database'] },
  { id: 'design', categories: ['design'] },
  { id: 'tools', categories: ['tool'] },
  { id: 'os', categories: ['os'] },
].map((group) => ({
  id: group.id as
    | 'languages'
    | 'web'
    | 'libraries'
    | 'frameworks'
    | 'databases'
    | 'design'
    | 'tools'
    | 'os',
  items: TECH_ITEMS.filter((t) =>
    (group.categories as TechCategory[]).includes(t.category),
  ),
}))

// Misma cantidad de iconos en ambas filas para que el carrusel llene el ancho
const rotate = <T,>(arr: T[], offset: number) =>
  arr.map((_, i) => arr[(i + offset) % arr.length]!)

export const TECHNOLOGIES = {
  row1: TECH_STACK,
  row2: rotate(TECH_STACK, 4),
}

export type ProjectCategory = 'web' | 'app' | 'resource'

export type Project = {
  id: string
  name: string
  full: string
  role: string
  desc: string
  tech: string[]
  tag: string
  year: string
  image: string
  category: ProjectCategory
  repoStatus: 'public' | 'private'
  team?: string
  repoUrl?: string
  liveUrl?: string
}

/** Placeholder neutro (gradiente + nombre) hasta tener capturas reales. */
function projectPlaceholder(name: string, from: string, to: string): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
  </defs>
  <rect width="900" height="600" fill="url(#g)"/>
  <text x="450" y="310" text-anchor="middle" fill="rgba(255,255,255,0.92)"
    font-family="ui-sans-serif, system-ui, sans-serif" font-size="42" font-weight="600">${name}</text>
</svg>`.trim()

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const SITE_URL = 'https://ejeoxlac.com'

export const PROJECTS: Project[] = [
  {
    id: '00',
    name: 'Ejeoxlac',
    full: 'Sitio web principal — blog y directorio de recursos',
    role: 'Desarrollador principal',
    desc: 'Sitio personal con blog y directorio de recursos sobre tecnología, con estilo Technical Noir. Incluye tutoriales, notas, RSS y fichas de herramientas.',
    tech: ['Astro', 'Tailwind CSS', 'TypeScript', 'Markdown', 'Cloudflare'],
    tag: 'Publicado',
    year: '2026',
    image: '/images/projects/ejeoxlac-web.png',
    category: 'web',
    repoStatus: 'public',
    liveUrl: SITE_URL,
  },
  {
    id: '10',
    name: 'GeoZone',
    full: 'Editor global de zonas de trabajo',
    role: 'Desarrollador principal',
    desc: 'Editor de mapas público y abierto para crear, editar y dividir zonas de trabajo en cualquier parte del mundo, con importación y exportación GeoJSON. Corre por completo en el navegador, sin backend ni cuentas, con mapas base de OpenFreeMap e interfaz en inglés, español y portugués.',
    tech: [
      'Vite',
      'React',
      'TypeScript',
      'MapLibre GL',
      'Terra Draw',
      'OpenFreeMap',
      'pnpm',
    ],
    tag: 'En desarrollo activo',
    year: '2026',
    image: '/images/projects/geozone.png',
    category: 'web',
    repoStatus: 'public',
    repoUrl: 'https://github.com/ejeoxlac/GeoZone',
    liveUrl: 'https://ejeoxlac.github.io/GeoZone/',
  },
  {
    id: '08',
    name: 'WorldGeoJSON',
    full: 'Visor de mapas GeoJSON por país',
    role: 'Desarrollador principal',
    desc: 'Visor de mapas que lee el GeoJSON de un repositorio por país, sin copiar los datos al proyecto. Filtra por la jerarquía administrativa y activa capas temáticas. Venezuela es el primer país, con estados, municipios, parroquias, ciudades y carreteras.',
    tech: ['Vite', 'MapLibre GL', 'JavaScript', 'OpenStreetMap', 'pnpm'],
    tag: 'Publicado',
    year: '2026',
    image: '/images/projects/worldgeojson.png',
    category: 'web',
    repoStatus: 'public',
    repoUrl: 'https://github.com/ejeoxlac/WorldGeoJSON',
    liveUrl: 'https://worldgeojson.ejeoxlac.dev/',
  },
  {
    id: '09',
    name: 'VenGeoJSON',
    full: 'Capas geográficas de Venezuela en GeoJSON',
    role: 'Desarrollador principal',
    desc: 'Capas geográficas de Venezuela en GeoJSON: entidades federales, 335 municipios, 1134 parroquias, ciudades y red vial. Listas para mapas web y análisis espacial, y se sirven de forma estática, sin dependencias ni compilación.',
    tech: ['GeoJSON', 'JavaScript', 'Node.js', 'pnpm'],
    tag: 'Publicado',
    year: '2026',
    image: projectPlaceholder('VenGeoJSON', '#0f3d3e', '#1a5c4a'),
    category: 'resource',
    repoStatus: 'public',
    repoUrl: 'https://github.com/ejeoxlac/VenGeoJSON',
  },
  {
    id: '07',
    name: 'UPTZ Web',
    full: 'Sitio web institucional — Universidad Politécnica Territorial del Zulia',
    role: 'Líder del equipo de desarrollo (UDs89)',
    desc: 'Sitio web oficial de la UPTZ: identidad institucional, carreras, noticias, autoridades, cobertura territorial en Cabimas y Ciudad Ojeda, y acceso a servicios estudiantiles. Lideré el desarrollo con apoyo de miembros de diseño gráfico de la universidad para los banners y piezas visuales solicitadas.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'OpenStreetMap'],
    tag: 'Publicado',
    year: '2026',
    image: '/images/projects/uptz-web.webp',
    category: 'web',
    repoStatus: 'private',
    liveUrl: 'https://uptzulia.edu.ve',
  },
  {
    id: '01',
    name: 'GRAU',
    full: 'Sistema de Gestión de Procesos Académicos Universitarios',
    role: 'Desarrollador principal',
    desc: 'Sistema de gestión de procesos académicos universitarios: control de notas, planes de estudio, registro de estudiantes, matrícula automática, evaluación docente y reportes administrativos.',
    tech: [
      'Next.js 15',
      'NestJS',
      'Prisma ORM',
      'PostgreSQL',
      'JWT',
      'NextAuth.js',
      'React Query',
      'Tailwind CSS',
      'shadcn/ui',
      'Swagger',
    ],
    tag: 'En desarrollo activo',
    year: '2026',
    image: projectPlaceholder('GRAU', '#1e293b', '#334155'),
    category: 'app',
    repoStatus: 'private',
    team: 'UDs89',
  },
  {
    id: '02',
    name: 'SIGUM',
    full: 'Sistema de Registro de Camiones de Agua',
    role: 'Desarrollador principal',
    desc: 'Sistema para el registro de camiones de agua de la parroquia, con dashboard, listado, detalle por camión y descarga de código QR con logos (app + Alcaldía de Cabimas).',
    tech: ['Next.js 14', 'Material UI', 'Recharts', 'NestJS', 'Prisma ORM', 'JWT'],
    tag: 'Desarrollado — no implementado',
    year: '2025',
    image: projectPlaceholder('SIGUM', '#0f172a', '#1e3a5f'),
    category: 'app',
    repoStatus: 'private',
    team: 'UDs89',
  },
  {
    id: '03',
    name: 'SCCSC',
    full: 'Sistema Comunitario Cabimas',
    role: 'Desarrollador principal',
    desc: 'Registro y seguimiento de necesidades comunitarias por parroquia en Cabimas, con roles diferenciados (Alcalde, Administrador, Coordinador, Director, Desarrollador), mapas y dashboards.',
    tech: [
      'Next.js',
      'Material UI',
      'TypeScript',
      'NestJS',
      'Prisma ORM',
      'React-Leaflet',
      'OpenStreetMap',
      'Recharts',
      'Multer',
    ],
    tag: '80% — Pausado',
    year: '2025',
    image: projectPlaceholder('SCCSC', '#14532d', '#1e3a5f'),
    category: 'app',
    repoStatus: 'private',
    team: 'UDs89',
  },
  {
    id: '04',
    name: 'PIRC',
    full: 'Sistema de Registro Civil',
    role: 'Colaborador (mejoras y finalización)',
    desc: 'Gestión de registro civil de nacimientos, defunciones y reconocimientos, con generación de actas en PDF y control territorial por estados/municipios/parroquias.',
    tech: [
      'Laravel 11',
      'PHP 8.2',
      'Livewire 3',
      'Laravel Jetstream',
      'Tailwind CSS',
      'Alpine.js',
      'MySQL/PostgreSQL',
      'DomPDF',
    ],
    tag: 'Pausado — mejoras pendientes',
    year: '2024',
    image: projectPlaceholder('PIRC', '#3f2e1e', '#5c4033'),
    category: 'app',
    repoStatus: 'private',
  },
  {
    id: '05',
    name: 'MIC',
    full: 'Mapa Interactivo de Cabimas',
    role: 'Desarrollador principal',
    desc: 'Mapa interactivo offline con ubicaciones de entidades públicas de Cabimas (salud, seguridad, bomberos, gobierno), con filtros, marcadores personalizados y pin arrastrable para obtener coordenadas.',
    tech: ['Next.js', 'React', 'Leaflet', 'React-Leaflet'],
    tag: 'Publicado',
    year: '2025',
    image: 'https://raw.githubusercontent.com/ejeoxlac/MIC/main/Docs/Preview/mic.png',
    category: 'web',
    repoStatus: 'public',
    repoUrl: 'https://github.com/ejeoxlac/MIC',
    liveUrl: 'https://mic.ejeoxlac.com',
  },
  {
    id: '06',
    name: 'SIEI',
    full: 'Sistema de Inventario de Equipos Informáticos',
    role: 'Desarrollador principal',
    desc: 'Gestión de bienes muebles vinculados a departamentos de una organización, con seguimiento detallado de activos asignados por área. Proyecto universitario con intención de implementación institucional.',
    tech: ['Python', 'MySQL', 'Pandas', 'Matplotlib'],
    tag: 'En planes de migrar a web',
    year: '2024',
    image: projectPlaceholder('SIEI', '#1e293b', '#475569'),
    category: 'app',
    repoStatus: 'public',
    repoUrl: 'https://github.com/ejeoxlac/SIEI',
  },
]

export type Contribution = {
  project: string
  author: string
  repoUrl: string
  description: string
  contribution: string
  tech?: string[]
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    project: 'Obsidian--ITS-Theme',
    author: 'ITS Theme (Obsidian)',
    repoUrl: 'https://github.com/ejeoxlac/Obsidian--ITS-Theme',
    description:
      'Tema visual para Obsidian, un editor de notas basado en Markdown.',
    contribution:
      'Solucioné un problema de interlineado en el archivo theme.css: en la línea 2980, la propiedad line-height (establecida en 1.3em) hacía que el texto de los títulos de las tarjetas en modo Canvas se solapara al hacer zoom out, especialmente en recuadros pequeños o con títulos largos. Cambié el valor a \'normal\' para corregir el solapamiento.',
    tech: ['CSS'],
  },
]

export const APTITUDE_IDS = [
  'fastLearner',
  'methodical',
  'diligent',
  'selfTaught',
  'underPressure',
  'responsible',
  'resilient',
  'teamwork',
] as const

export const EDUCATION = [
  { id: 'ing' as const, period: '2022 – 2024', org: 'UNERMB' },
  { id: 'tsu' as const, period: '2020 – 2022', org: 'UNERMB' },
  {
    id: 'highschool' as const,
    period: '2015 – 2020',
    org: 'U.E.N Julia Añez Gabaldón / U.E.P Santa Marta',
  },
]

export const EXPERIENCE = [
  { id: 'uptz' as const },
  { id: 'cabimas' as const },
] as const

export const NAV_ITEMS = [
  { id: 'inicio' },
  { id: 'sobre-mi' },
  { id: 'experiencia' },
  { id: 'proyectos' },
  { id: 'contribuciones' },
  { id: 'skills' },
  { id: 'contacto' },
] as const

export const NAV_LINKS = NAV_ITEMS.map((item) => item.id)

export const RESUME_URL = 'https://beacons.ai/ejeoxlac'

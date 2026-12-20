export const LOCALES = [
  { id: 'es', code: 'ES', htmlLang: 'es', nativeName: 'Español' },
  { id: 'en', code: 'EN', htmlLang: 'en', nativeName: 'English' },
  { id: 'pt-BR', code: 'PT', htmlLang: 'pt-BR', nativeName: 'Português (Brasil)' },
] as const

export type Locale = (typeof LOCALES)[number]['id']

export const DEFAULT_LOCALE: Locale = 'es'

export function isLocale(value: unknown): value is Locale {
  return value === 'es' || value === 'en' || value === 'pt-BR'
}

export type SkillLevel = 'high' | 'medium' | 'basic'

export type Dictionary = {
  nav: {
    aria: string
    openMenu: string
    closeMenu: string
    resume: string
    resumeSoon: string
    language: string
    languageAria: string
    items: {
      inicio: string
      'sobre-mi': string
      experiencia: string
      proyectos: string
      contribuciones: string
      skills: string
      contacto: string
    }
  }
  theme: {
    toLight: string
    toDark: string
    light: string
    dark: string
  }
  hero: {
    available: string
    remote: string
    title: string
    location: string
    seeProjects: string
    scroll: string
  }
  about: {
    label: string
    title: string
    p1: string
    p2: string
    aptitudes: string
    aptitudeItems: {
      fastLearner: string
      methodical: string
      diligent: string
      selfTaught: string
      underPressure: string
      responsible: string
      resilient: string
      teamwork: string
    }
  }
  experience: {
    label: string
    title: string
    education: string
    jobs: string
    educationItems: {
      ing: string
      tsu: string
      highschool: string
    }
    jobItems: {
      uptz: {
        period: string
        title: string
        org: string
        bullets: [string, string, string]
      }
      cabimas: {
        period: string
        title: string
        org: string
        bullets: [string, string, string]
      }
    }
  }
  projects: {
    label: string
    title: string
    filtersAria: string
    filters: {
      all: string
      web: string
      app: string
      resource: string
    }
    role: string
    teamLabel: string
    viewSite: string
    viewRepo: string
    viewDetails: string
    hideDetails: string
    previewAlt: string
    items: Record<
      string,
      {
        full: string
        role: string
        desc: string
        tag: string
      }
    >
  }
  contributions: {
    label: string
    title: string
    intro: string
    badge: string
    myWork: string
    items: Record<
      string,
      {
        description: string
        contribution: string
      }
    >
  }
  skills: {
    label: string
    title: string
    levels: Record<SkillLevel, string>
    names: Record<string, string>
    groups: {
      languages: string
      web: string
      libraries: string
      frameworks: string
      databases: string
      design: string
      tools: string
      os: string
    }
  }
  contact: {
    label: string
    title: string
    headline: string
    subtext: string
    beaconsDesc: string
    beaconsAria: string
    extraLabel: string
    emailLabel: string
    email: string
    emailAria: string
    webLabel: string
    webAria: string
    linkedinAria: string
    githubAria: string
  }
  footer: {
    rights: string
    socialAria: string
    xAria: string
    instagramAria: string
  }
}

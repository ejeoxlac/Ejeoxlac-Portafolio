'use client'

import { PROJECTS } from '@/lib/portfolio'
import { useI18n } from '@/lib/i18n'
import styles from '@/styles/portfolio.module.css'
import ProjectsGrid from './ProjectsGrid'
import Section from './Section'

export default function Projects() {
  const { t } = useI18n()

  return (
    <Section id="proyectos">
      <div className="container">
        <p className={styles.sectionLabel}>{t.projects.label}</p>
        <h2 className={styles.sectionTitle}>{t.projects.title}</h2>
        <ProjectsGrid projects={PROJECTS} />
      </div>
    </Section>
  )
}

'use client'

import { CONTRIBUTIONS } from '@/lib/portfolio'
import { useI18n } from '@/lib/i18n'
import { ArrowUpRight } from 'lucide-react'
import styles from '@/styles/portfolio.module.css'
import Section from './Section'

export default function Contributions() {
  const { t } = useI18n()

  return (
    <Section id="contribuciones">
      <div className="container">
        <p className={styles.sectionLabel}>{t.contributions.label}</p>
        <h2 className={styles.sectionTitle}>{t.contributions.title}</h2>
        <p className={styles.contributionsIntro}>{t.contributions.intro}</p>

        <div className={styles.contributionsList}>
          {CONTRIBUTIONS.map((item) => {
            const copy = t.contributions.items[item.project] ?? {
              description: item.description,
              contribution: item.contribution,
            }

            return (
              <article key={item.repoUrl} className={styles.contributionCardV4}>
                <div className={styles.contributionCardHeader}>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contributionCardTitle}
                  >
                    {item.project}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <span className={styles.contributionBadge}>
                    {t.contributions.badge}
                  </span>
                </div>
                <p className={styles.contributionAuthor}>{item.author}</p>
                <p className={styles.contributionDesc}>{copy.description}</p>
                <div className={styles.contributionDetail}>
                  <p className={styles.contributionDetailLabel}>
                    {t.contributions.myWork}
                  </p>
                  <p className={styles.contributionText}>{copy.contribution}</p>
                </div>
                {item.tech && item.tech.length > 0 && (
                  <div className={styles.contributionTech}>
                    {item.tech.map((tech) => (
                      <span key={tech} className={styles.projectTechTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

'use client'

import { EDUCATION, EXPERIENCE } from '@/lib/portfolio'
import { useI18n } from '@/lib/i18n'
import { Terminal } from 'lucide-react'
import styles from '@/styles/portfolio.module.css'
import Section from './Section'

export default function Experience() {
  const { t } = useI18n()

  return (
    <Section id="experiencia">
      <div className="container">
        <p className={styles.sectionLabel}>{t.experience.label}</p>
        <h2 className={styles.sectionTitle}>{t.experience.title}</h2>

        <div className={styles.experienceGrid}>
          <div className={styles.experienceCol}>
            <h3 className={styles.timelineHeader}>{t.experience.education}</h3>
            <div className={styles.timelineLine}>
              {EDUCATION.map((entry, index) => (
                <div key={entry.id} className={styles.timelineLineItem}>
                  <span
                    className={
                      index === 0 ? styles.timelineDotActive : styles.timelineDot
                    }
                    aria-hidden="true"
                  />
                  <p
                    className={
                      index === 0
                        ? styles.timelineLinePeriodActive
                        : styles.timelineLinePeriod
                    }
                  >
                    {entry.period}
                  </p>
                  <p className={styles.timelineTitle}>
                    {t.experience.educationItems[entry.id]}
                  </p>
                  <p className={styles.timelineOrg}>{entry.org}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.experienceCol}>
            <h3 className={styles.timelineHeader}>{t.experience.jobs}</h3>
            {EXPERIENCE.map((job) => {
              const copy = t.experience.jobItems[job.id]

              return (
                <div key={job.id} className={styles.glassPanel}>
                  <div className={styles.experienceJobHeader}>
                    <p className={styles.timelineLinePeriodActive}>{copy.period}</p>
                    <p className={styles.timelineTitle}>{copy.title}</p>
                    <p className={styles.timelineOrg}>{copy.org}</p>
                  </div>
                  <ul className={styles.experienceList}>
                    {copy.bullets.map((item) => (
                      <li key={item} className={styles.experienceListItem}>
                        <Terminal
                          className={styles.experienceListIcon}
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}

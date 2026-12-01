'use client'

import { APTITUDE_IDS } from '@/lib/portfolio'
import { useI18n } from '@/lib/i18n'
import styles from '@/styles/portfolio.module.css'
import AboutPhoto from './AboutPhoto'
import Section from './Section'

export default function About() {
  const { t } = useI18n()

  return (
    <Section id="sobre-mi">
      <div className="container">
        <p className={styles.sectionLabel}>{t.about.label}</p>
        <h2 className={styles.sectionTitle}>{t.about.title}</h2>
        <div className={styles.aboutGrid}>
          <div className={styles.glassPanel}>
            <div className={styles.terminalDots} aria-hidden="true">
              <span className={styles.terminalDotRed} />
              <span className={styles.terminalDotYellow} />
              <span className={styles.terminalDotGreen} />
            </div>
            <div className={styles.aboutText}>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
          </div>

          <div className={styles.aboutSide}>
            <AboutPhoto />
            <div className={styles.aptitudesBlock}>
              <p className={styles.aptitudesLabel}>{t.about.aptitudes}</p>
              <div className={styles.aptitudesList}>
                {APTITUDE_IDS.map((id, i) => (
                  <span
                    key={id}
                    className={styles.aptitud}
                    style={{ animationDelay: `${i * 0.07}s` }}
                  >
                    {t.about.aptitudeItems[id]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

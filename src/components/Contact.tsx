'use client'

import { ArrowRight, ExternalLink, Mail } from 'lucide-react'
import {
  BeaconsIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
} from '@/components/icons/brand-icons'
import { useI18n } from '@/lib/i18n'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/portfolio'
import styles from '@/styles/portfolio.module.css'
import Section from './Section'

const CONTACT_MAIN = [
  {
    href: 'https://www.linkedin.com/in/ejeoxlac/',
    label: 'LinkedIn',
    ariaKey: 'linkedinAria' as const,
    Icon: LinkedinIcon,
  },
] as const

const CONTACT_EXTRA = [
  {
    href: 'https://github.com/ejeoxlac',
    label: 'GitHub',
    ariaKey: 'githubAria' as const,
    Icon: GithubIcon,
  },
  {
    href: SITE_URL,
    labelKey: 'webLabel' as const,
    ariaKey: 'webAria' as const,
    Icon: GlobeIcon,
  },
  {
    href: 'https://beacons.ai/ejeoxlac',
    label: 'Beacons',
    ariaKey: 'beaconsAria' as const,
    Icon: BeaconsIcon,
    featured: true,
  },
] as const

export default function Contact() {
  const { t } = useI18n()

  return (
    <Section id="contacto">
      <div className="container">
        <p className={styles.sectionLabel}>{t.contact.label}</p>
        <h2 className={styles.sectionTitle}>{t.contact.title}</h2>

        <div className={styles.contactGrid}>
          <div className={styles.contactTop}>
            <div className={styles.contactIntro}>
              <p className={styles.contactHeadline}>{t.contact.headline}</p>
              <p className={styles.contactSubtext}>{t.contact.subtext}</p>
            </div>

            <div className={styles.contactMain}>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={styles.contactEmail}
              aria-label={t.contact.emailAria}
            >
              <div className={styles.contactCardLeft}>
                <span className={styles.contactEmailIcon} aria-hidden="true">
                  <Mail size={22} strokeWidth={1.75} />
                </span>
                <span className={styles.contactEmailMeta}>
                  <span className={styles.contactEmailKicker}>
                    {t.contact.emailLabel}
                  </span>
                  <span className={styles.contactEmailAddress}>
                    {CONTACT_EMAIL}
                  </span>
                </span>
              </div>
              <ArrowRight
                className={styles.contactEmailArrow}
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>

            {CONTACT_MAIN.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={styles.contactCard}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact[link.ariaKey]}
              >
                <div className={styles.contactCardLeft}>
                  <link.Icon className={styles.contactCardIcon} size={22} />
                  <span className={styles.contactCardLabel}>{link.label}</span>
                </div>
                <ExternalLink
                  className={styles.contactCardExternal}
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            ))}
            </div>
          </div>

          <div className={styles.contactExtra}>
            <p className={styles.contactExtraLabel}>{t.contact.extraLabel}</p>
            <div className={styles.contactExtraDivider} aria-hidden="true" />
            <div className={styles.contactExtraList}>
              {CONTACT_EXTRA.map((link) => {
                const featured = 'featured' in link && link.featured
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={
                      featured
                        ? styles.contactExtraCardPrimary
                        : styles.contactExtraCard
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.contact[link.ariaKey]}
                  >
                    <div className={styles.contactCardLeft}>
                      <link.Icon
                        className={
                          featured
                            ? styles.contactExtraIconPrimary
                            : styles.contactCardIcon
                        }
                        size={20}
                      />
                      <span
                        className={
                          featured
                            ? styles.contactExtraLabelPrimary
                            : styles.contactExtraCardLabel
                        }
                      >
                        {'labelKey' in link
                          ? t.contact[link.labelKey]
                          : link.label}
                      </span>
                    </div>
                    {featured ? (
                      <ArrowRight
                        className={styles.contactExtraArrowPrimary}
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ) : (
                      <ExternalLink
                        className={styles.contactCardExternal}
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

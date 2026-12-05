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

const CONTACT_PRIMARY = {
  href: 'https://beacons.ai/ejeoxlac',
  label: 'Beacons',
}

const CONTACT_LINKS = [
  {
    href: `mailto:${CONTACT_EMAIL}`,
    label: CONTACT_EMAIL,
    ariaKey: 'emailAria' as const,
    Icon: Mail,
    external: false,
  },
  {
    href: SITE_URL,
    label: 'Web',
    ariaKey: 'webAria' as const,
    Icon: GlobeIcon,
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/ejeoxlac/',
    label: 'LinkedIn',
    ariaKey: 'linkedinAria' as const,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    href: 'https://github.com/ejeoxlac',
    label: 'GitHub',
    ariaKey: 'githubAria' as const,
    Icon: GithubIcon,
    external: true,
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
          <div className={styles.contactIntro}>
            <p className={styles.contactHeadline}>{t.contact.headline}</p>
            <p className={styles.contactSubtext}>{t.contact.subtext}</p>
          </div>

          <div className={styles.contactCards}>
            {CONTACT_LINKS.map(({ href, label, ariaKey, Icon, external }) => (
              <a
                key={href}
                href={href}
                className={styles.contactCard}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                aria-label={t.contact[ariaKey]}
              >
                <div className={styles.contactCardLeft}>
                  <Icon className={styles.contactCardIcon} size={22} />
                  <span className={styles.contactCardLabel}>{label}</span>
                </div>
                {external ? (
                  <ExternalLink
                    className={styles.contactCardExternal}
                    size={20}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            ))}

            <a
              href={CONTACT_PRIMARY.href}
              className={styles.contactCardPrimary}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.contact.beaconsAria}
            >
              <div className={styles.contactCardLeft}>
                <BeaconsIcon
                  className={styles.contactCardIconPrimary}
                  size={22}
                />
                <span className={styles.contactCardLabelPrimary}>
                  {CONTACT_PRIMARY.label}
                </span>
              </div>
              <ArrowRight
                className={styles.contactCardArrowPrimary}
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}

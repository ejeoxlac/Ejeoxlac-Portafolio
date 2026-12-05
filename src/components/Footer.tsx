'use client'

import { BrandLogo } from '@/components/icons/brand-icons'
import { useI18n } from '@/lib/i18n'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/portfolio'
import styles from '@/styles/portfolio.module.css'

const FOOTER_SOCIAL = [
  { href: `mailto:${CONTACT_EMAIL}`, label: 'Email' },
  { href: SITE_URL, labelKey: 'webLabel' as const },
  { href: 'https://github.com/ejeoxlac', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ejeoxlac/', label: 'LinkedIn' },
  { href: 'https://x.com/ejeoxlac', label: 'X' },
  { href: 'https://www.instagram.com/ejeoxlac/', label: 'Instagram' },
  { href: 'https://beacons.ai/ejeoxlac', label: 'Beacons' },
] as const

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <span className={styles.footerBrand}>
          <BrandLogo size={28} className={styles.footerLogo} />
          Ejeoxlac
        </span>
        <p className={styles.footerText}>
          © {new Date().getFullYear()} Bill Anthony Niño Riera. {t.footer.rights}
        </p>
        <div className={styles.footerLinks}>
          {FOOTER_SOCIAL.map((link) => {
            const isMailto = link.href.startsWith('mailto:')
            return (
              <a
                key={link.href}
                href={link.href}
                className={styles.footerLink}
                {...(isMailto
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {'labelKey' in link ? t.contact[link.labelKey] : link.label}
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}

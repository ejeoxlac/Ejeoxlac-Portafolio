'use client'

import { Mail } from 'lucide-react'
import {
  BeaconsIcon,
  BrandLogo,
  GithubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from '@/components/icons/brand-icons'
import { useI18n, type Dictionary } from '@/lib/i18n'
import { SITE_URL } from '@/lib/portfolio'
import styles from '@/styles/portfolio.module.css'

const FOOTER_SOCIAL = [
  {
    kind: 'email' as const,
    Icon: Mail,
    aria: (t: Dictionary) => t.contact.emailAria,
  },
  {
    href: SITE_URL,
    Icon: GlobeIcon,
    aria: (t: Dictionary) => t.contact.webAria,
  },
  {
    href: 'https://github.com/ejeoxlac',
    Icon: GithubIcon,
    aria: (t: Dictionary) => t.contact.githubAria,
  },
  {
    href: 'https://www.linkedin.com/in/ejeoxlac/',
    Icon: LinkedinIcon,
    aria: (t: Dictionary) => t.contact.linkedinAria,
  },
  {
    href: 'https://x.com/ejeoxlac',
    Icon: XIcon,
    aria: (t: Dictionary) => t.footer.xAria,
  },
  {
    href: 'https://www.instagram.com/ejeoxlac/',
    Icon: InstagramIcon,
    aria: (t: Dictionary) => t.footer.instagramAria,
  },
  {
    href: 'https://beacons.ai/ejeoxlac',
    Icon: BeaconsIcon,
    aria: (t: Dictionary) => t.contact.beaconsAria,
  },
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

        <nav className={styles.footerLinks} aria-label={t.footer.socialAria}>
          {FOOTER_SOCIAL.map((link) => {
            const href =
              'kind' in link
                ? `mailto:${t.contact.email}`
                : link.href
            const isMailto = href.startsWith('mailto:')
            return (
              <a
                key={href}
                href={href}
                className={styles.footerLink}
                aria-label={link.aria(t)}
                {...(isMailto
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <link.Icon size={18} strokeWidth={1.75} />
              </a>
            )
          })}
        </nav>

        <p className={styles.footerText}>
          <span>© {new Date().getFullYear()} Bill Anthony Niño Riera.</span>
          <span>{t.footer.rights}</span>
        </p>
      </div>
    </footer>
  )
}

'use client'

import { useI18n } from '@/lib/i18n'
import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import styles from '@/styles/portfolio.module.css'

type Theme = 'light' | 'dark'

function readTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
  localStorage.setItem('theme', theme)
}

export default function ThemeToggle() {
  const { t } = useI18n()
  const prefersReducedMotion = useReducedMotion()
  const [theme, setTheme] = useState<Theme>('dark')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setTheme(readTheme())
    setReady(true)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const iconTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const }

  const commitTheme = (value: Theme) => {
    flushSync(() => {
      applyTheme(value)
      setTheme(value)
    })
  }

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    const origin = { x: event.clientX, y: event.clientY }
    const skipMotion =
      Boolean(prefersReducedMotion) ||
      typeof document.startViewTransition !== 'function'

    if (skipMotion) {
      const root = document.documentElement
      if (!prefersReducedMotion) root.classList.add('theme-transitioning')
      commitTheme(next)
      if (!prefersReducedMotion) {
        window.setTimeout(() => root.classList.remove('theme-transitioning'), 480)
      }
      return
    }

    const endRadius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y),
    )

    const transition = document.startViewTransition(() => {
      commitTheme(next)
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${origin.x}px ${origin.y}px)`,
              `circle(${endRadius}px at ${origin.x}px ${origin.y}px)`,
            ],
          },
          {
            duration: 580,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        commitTheme(next)
      })
  }

  return (
    <button
      type="button"
      className={styles.themeToggle}
      aria-label={next === 'light' ? t.theme.toLight : t.theme.toDark}
      title={next === 'light' ? t.theme.light : t.theme.dark}
      onClick={handleToggle}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!ready || theme === 'dark' ? (
          <motion.span
            key="sun"
            className={styles.themeToggleIcon}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={iconTransition}
          >
            <Sun size={18} strokeWidth={2} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            className={styles.themeToggleIcon}
            initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
            transition={iconTransition}
          >
            <Moon size={18} strokeWidth={2} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

'use client'

import { LOCALES, useI18n } from '@/lib/i18n'
import { Check, Globe } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from '@/styles/portfolio.module.css'

export default function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n()
  const prefersReducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [coords, setCoords] = useState({ top: 0, right: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.16, 1, 0.3, 1] as const }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    const updateCoords = () => {
      const button = rootRef.current?.querySelector('button')
      if (!button) return
      const rect = button.getBoundingClientRect()
      setCoords({
        top: rect.bottom + 10,
        right: window.innerWidth - rect.right,
      })
    }

    updateCoords()

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (
        rootRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return
      }
      setOpen(false)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('resize', updateCoords)
    window.addEventListener('scroll', updateCoords, true)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('resize', updateCoords)
      window.removeEventListener('scroll', updateCoords, true)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className={styles.langSwitch} ref={rootRef}>
      <button
        type="button"
        className={styles.themeToggle}
        aria-label={t.nav.languageAria}
        title={t.nav.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={18} strokeWidth={2} />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={menuRef}
                id={menuId}
                className={styles.langMenu}
                role="listbox"
                aria-label={t.nav.language}
                style={{ top: coords.top, right: coords.right }}
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={panelTransition}
              >
                {LOCALES.map((item) => {
                  const isActive = locale === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`${styles.langMenuItem} ${
                        isActive ? styles.langMenuItemActive : ''
                      }`}
                      onClick={() => {
                        setLocale(item.id)
                        setOpen(false)
                      }}
                    >
                      <span className={styles.langMenuCode}>{item.code}</span>
                      <span className={styles.langMenuName}>{item.nativeName}</span>
                      {isActive && (
                        <Check
                          className={styles.langMenuCheck}
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  )
}

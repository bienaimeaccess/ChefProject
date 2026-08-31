import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import type { NavLink } from '../../data/content'
import { site } from '../../data/content'
import { Button } from '../ui/Button'
import { AppLink } from '../ui/AppLink'

type Props = {
  open: boolean
  onClose: () => void
  links: NavLink[]
}

export function MobileNav({ open, onClose, links }: Props) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-ink text-paper lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex h-[var(--header-h)] items-center justify-between px-[var(--space-gutter)]">
            <div className="flex flex-col items-start leading-none">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-accent-bright">
                {site.chefName}
              </p>
              <p className="display-title text-distress-red text-[1.7rem] tracking-[0.06em]">Kitchen</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/20 text-paper transition hover:border-accent hover:text-accent-bright"
              aria-label="Close menu"
            >
              <span className="relative block h-5 w-5" aria-hidden>
                <span className="absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-[var(--space-gutter)] pb-16" aria-label="Mobile">
            <ul className="space-y-1">
              {links.map((link, i) => (
                <li key={link.href}>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <AppLink
                      href={link.href}
                      onClick={onClose}
                      className="font-display block py-2 text-[clamp(2.6rem,12vw,4rem)] leading-none tracking-[0.04em] no-underline"
                    >
                      {link.label}
                    </AppLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href="/#live" variant="primary" onClick={onClose}>
                {site.primaryCta}
              </Button>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

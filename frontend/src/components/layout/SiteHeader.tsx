import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { navLinks, site } from '../../data/content'
import { AppLink } from '../ui/AppLink'
import { WatchLiveMark } from '../ui/WatchLiveMark'
import { MobileNav } from '../navigation/MobileNav'

function linkIsActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b border-white/10 bg-black/45 backdrop-blur-md"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative mx-auto flex h-full max-w-editorial items-center justify-between gap-4 px-[var(--space-gutter)]">
          <AppLink href="/" className="relative z-10 flex flex-col items-start leading-none no-underline">
            <span className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-accent-bright">
              {site.chefName}
            </span>
            <span className="display-title text-distress-red text-[1.85rem] leading-none tracking-[0.06em]">
              Kitchen
            </span>
          </AppLink>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = linkIsActive(link.href, pathname)
              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  className={[
                    'relative text-[0.78rem] font-semibold uppercase tracking-[0.14em] no-underline transition-colors',
                    active ? 'text-white' : 'text-white/75 hover:text-white',
                  ].join(' ')}
                >
                  {link.label}
                  {active ? <span className="absolute inset-x-0 -bottom-2 h-px bg-accent" /> : null}
                </AppLink>
              )
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-3">
            <AppLink
              href="/#live"
              className="hidden min-h-10 items-center gap-2.5 rounded-md bg-accent px-4 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white no-underline shadow-[0_8px_22px_rgba(227,28,35,0.4)] transition hover:bg-accent-bright lg:inline-flex"
            >
              <WatchLiveMark className="h-5 w-5" />
              Watch live
            </AppLink>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-paper transition hover:border-accent hover:text-accent-bright lg:hidden"
              aria-expanded={open}
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNav open={open} onClose={() => setOpen(false)} links={navLinks} />
    </>
  )
}

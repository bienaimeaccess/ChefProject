import { navLinks, site, socialLinks } from '../../data/content'
import { Container } from '../ui/Container'
import { AppLink } from '../ui/AppLink'

export function SiteFooter() {
  return (
    <footer id="contact" className="texture-panel relative border-t border-white/10 pt-12 pb-8 text-paper">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <Container className="relative z-[1]">
        <div className="grid gap-8 md:grid-cols-[1.4fr_0.9fr_1fr] md:gap-10">
            <div>
              <AppLink href="/" className="flex flex-col items-start leading-none no-underline">
                <span className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-accent-bright">
                  {site.chefName}
                </span>
                <span className="display-title text-distress-red text-[2rem] leading-none tracking-[0.06em]">
                  Kitchen
                </span>
              </AppLink>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              Premium plates. Live kitchen energy. Videos that actually slap. Built for people who cook with attitude.
            </p>
          </div>

          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-accent-bright">Navigate</p>
            <ul className="mt-3 space-y-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={link.href}
                    className="text-[0.95rem] font-medium text-paper/85 no-underline transition hover:text-accent-bright"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-accent-bright">Contact</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block text-[0.95rem] text-paper/85 no-underline transition hover:text-accent-bright"
            >
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="mt-1.5 block text-[0.95rem] text-paper/85 no-underline transition hover:text-accent-bright"
            >
              {site.phone}
            </a>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-muted no-underline transition hover:text-accent-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8rem] text-muted">{site.copyright}</p>
          <p className="text-[0.8rem] uppercase tracking-[0.12em] text-muted">{site.address}</p>
        </div>
      </Container>
    </footer>
  )
}

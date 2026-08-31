import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { site, socialLinks } from '../data/content'
import { useSiteContent } from '../context/ContentContext'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SkipLink } from '../components/layout/SkipLink'
import { Container } from '../components/ui/Container'

export function ContactPage() {
  const { addContactSubmission } = useSiteContent()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    addContactSubmission({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    })
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
    window.setTimeout(() => setSent(false), 3500)
  }

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" className="text-paper">
        <section className="section-pad section-shell pt-[calc(var(--header-h)+2rem)]">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <div className="max-w-2xl">
                <h1 className="display-title text-distress text-[clamp(2.4rem,6vw,4rem)]">Contact</h1>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">
                  Bookings, collabs, or kitchen talk — drop a line. The pass is listening.
                </p>
              </div>
              <Link
                to="/"
                className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-muted no-underline transition hover:text-accent-bright"
              >
                ← Back to home
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.2fr]">
              <div className="glass-card space-y-5 rounded-card p-6">
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent-bright">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1.5 block text-[1rem] text-paper no-underline transition hover:text-accent-bright"
                  >
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent-bright">
                    Phone
                  </p>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    className="mt-1.5 block text-[1rem] text-paper no-underline transition hover:text-accent-bright"
                  >
                    {site.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent-bright">
                    Location
                  </p>
                  <p className="mt-1.5 text-[1rem] text-muted">{site.address}</p>
                </div>
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent-bright">
                    Social
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-3">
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

              <form onSubmit={onSubmit} className="glass-card space-y-4 rounded-card p-6">
                <label className="block">
                  <span className="mb-1.5 block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Name
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-[2px] border border-white/15 bg-ink px-3.5 py-3 outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-[2px] border border-white/15 bg-ink px-3.5 py-3 outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Message
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={5}
                    className="w-full resize-y rounded-[2px] border border-white/15 bg-ink px-3.5 py-3 outline-none focus:border-accent"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button type="submit" className="btn-primary min-h-11 px-6 text-[0.8rem] font-bold tracking-[0.08em]">
                    Send message
                  </button>
                  {sent ? (
                    <span className="text-sm font-medium text-accent-bright">Message sent. We’ll get back soon.</span>
                  ) : null}
                </div>
              </form>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

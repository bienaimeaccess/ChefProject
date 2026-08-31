import type { ReactNode } from 'react'
import type { FeatureCard } from '../../data/content'

export function FeatureCardVisual({ type }: { type: FeatureCard['visual'] }) {
  if (type === 'live') {
    return (
      <div className="relative h-32 overflow-hidden rounded-[0.35rem] bg-[#1a1412] ring-1 ring-accent/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(227,28,35,0.55),transparent_55%)]" />
        <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/35 blur-xl" />
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25">
          <span className="live-dot" />
        </div>
        <p className="absolute bottom-3 left-0 right-0 text-center text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/55">
          On air
        </p>
      </div>
    )
  }

  if (type === 'playlist') {
    return (
      <div className="relative h-32 overflow-hidden rounded-[0.35rem] bg-[#1a1412] p-3.5 ring-1 ring-accent/30">
        <div className="space-y-2">
          {[72, 88, 56].map((w, i) => (
            <div key={w} className="flex items-center gap-2.5 rounded-[3px] bg-white/[0.04] px-2.5 py-2">
              <span className="grid h-5 w-5 place-items-center rounded-[3px] bg-accent/25 text-[0.65rem] font-bold text-accent-bright">
                {i + 1}
              </span>
              <span className="h-1.5 rounded-full bg-white/15" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-32 overflow-hidden rounded-[0.35rem] bg-[#1a1412] ring-1 ring-accent/30">
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
        alt=""
        className="h-full w-full object-cover opacity-70"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1412] via-[#1a1412]/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(227,28,35,0.35),transparent_50%)]" />
    </div>
  )
}

type ScreenCardProps = {
  title: string
  description: string
  tag?: string
  children: ReactNode
  className?: string
}

export function ScreenCard({ title, description, tag, children, className = '' }: ScreenCardProps) {
  return (
    <article className={`glass-card h-full rounded-card p-4 md:p-5 ${className}`.trim()}>
      {children}
      {tag ? <span className="section-kicker mt-4 !normal-case !tracking-normal">{tag}</span> : null}
      <h3
        className={`display-title text-distress text-[1.7rem] leading-none tracking-[0.04em] ${tag ? 'mt-2.5' : 'mt-4'}`}
      >
        {title}
      </h3>
      <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{description}</p>
    </article>
  )
}

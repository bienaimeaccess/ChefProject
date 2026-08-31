import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  title: string
  body?: string
  align?: 'center' | 'left'
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'center',
  children,
}: Props) {
  const aligned = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <Reveal>
      <div className={`max-w-3xl ${aligned}`}>
        <p className="label-meta">{eyebrow}</p>
        <h2 className="display-title text-distress mt-2 text-[clamp(2.4rem,5.5vw,4rem)]">
          {title}
        </h2>
        {body ? (
          <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">{body}</p>
        ) : null}
        {children}
      </div>
    </Reveal>
  )
}

import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  wide?: boolean
  id?: string
}

export function Container({ children, className = '', wide = false, id }: Props) {
  return (
    <div
      id={id}
      className={`mx-auto w-full px-[var(--space-gutter)] ${wide ? 'max-w-editorial' : 'max-w-container'} ${className}`.trim()}
    >
      {children}
    </div>
  )
}

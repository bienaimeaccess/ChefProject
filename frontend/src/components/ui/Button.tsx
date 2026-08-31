import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'ghost' | 'link'

type Props = {
  children: ReactNode
  href: string
  variant?: Variant
  className?: string
  onClick?: () => void
}

const variants: Record<Variant, string> = {
  primary: 'btn-primary px-7 py-3.5 min-h-12 text-white',
  ghost: 'btn-ghost px-7 py-3.5 min-h-12',
  link: 'bg-transparent text-muted hover:text-paper px-0 py-0 min-h-0 rounded-none border-0',
}

function isRouterPath(href: string) {
  return href.startsWith('/') && !href.startsWith('//')
}

export function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
}: Props) {
  const classNames = [
    'inline-flex items-center justify-center gap-2',
    'font-sans text-[0.82rem] font-bold tracking-[0.08em]',
    'no-underline transition-colors duration-300',
    variants[variant],
    className,
  ].join(' ')

  if (isRouterPath(href)) {
    return (
      <motion.div
        className="inline-flex"
        whileHover={variant === 'link' ? { x: 2 } : { y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to={href} onClick={onClick} className={classNames}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover={variant === 'link' ? { x: 2 } : { y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={classNames}
    >
      {children}
    </motion.a>
  )
}

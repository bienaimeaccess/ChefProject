import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

/** Client-side nav for app routes; plain anchors for hash / external links */
export function AppLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string
  className?: string
  children: ReactNode
  onClick?: () => void
}) {
  const isExternal =
    href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
  const isHashOnly = href.startsWith('#')
  const isAppRoute = href.startsWith('/') && !href.startsWith('//')

  if (isExternal || isHashOnly || !isAppRoute) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

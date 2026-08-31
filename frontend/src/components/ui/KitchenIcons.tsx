type IconProps = { className?: string }

export function IconClock({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v5.2l3.2 1.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconHat({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4 14c0-4 3.2-7.5 8-7.5S20 10 20 14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M5 14h14v3.5H5V14z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 6.8c.6-1.5 1.8-2.3 4-2.3s3.4.8 4 2.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconChat({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 6.5h14v9.2H9.2L5 19V6.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function IconFlame({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 3c1 3.4-1.4 5.4-2.8 7.4-1.6 2.2-2.8 4.2-1.9 6.8.7 2 2.5 3.5 4.7 3.8 2.2-.3 4-1.8 4.7-3.8.9-2.6-.3-4.6-1.9-6.8C16.4 8.4 14 6.4 12 3z" />
    </svg>
  )
}

export function IconPeople({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="9" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16" cy="9" r="1.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 17.5c.6-2.4 2.6-3.8 4.6-3.8s4 1.4 4.6 3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M13.8 15.2c1.4-.4 3.1.2 4.2 2.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconSteak({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <ellipse cx="12" cy="12" rx="8" ry="5.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 12c1.2 1.4 2.6 2.2 4 2.2s2.8-.8 4-2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function IconBowl({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M5 11h14c-.4 4.2-3.6 7.5-7 7.5S5.4 15.2 5 11z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 8.5c.4-1.6 1.4-2.6 3-2.6s2.6 1 3 2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function IconFork({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M8 4v6M11 4v6M14 4v6M16 4v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 10h8v1.5c0 2.2-1.8 3.5-4 3.5s-4-1.3-4-3.5V10z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 15v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

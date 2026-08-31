export function WatchLiveMark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex h-[1.35em] w-[1.35em] shrink-0 items-center justify-center ${className}`.trim()}
      aria-hidden
    >
      <span className="absolute inset-0 rounded-full border border-current opacity-90" />
      <span className="absolute inset-[3px] rounded-full border border-current opacity-70" />
      <span className="h-[0.32em] w-[0.32em] rounded-full bg-current" />
    </span>
  )
}

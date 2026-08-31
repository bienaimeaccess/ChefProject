import { WatchLiveMark } from '../ui/WatchLiveMark'

export function LiveJoinBar() {
  return (
    <div className="px-[var(--space-gutter)] py-2 md:py-3">
      <div className="live-join-bar" role="region" aria-label="Join the live">
        <div className="relative z-[1] flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row sm:gap-6 sm:px-8 sm:py-6">
          <p className="flex items-center gap-2.5 text-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white sm:text-left sm:text-[0.82rem]">
            <WatchLiveMark className="h-5 w-5 shrink-0" />
            Join the live. Be part of the kitchen.
          </p>
          <a
            href="#live"
            className="inline-flex min-h-11 shrink-0 items-center bg-black px-6 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white no-underline transition hover:bg-black/85"
          >
            Watch live now
          </a>
        </div>
      </div>
    </div>
  )
}

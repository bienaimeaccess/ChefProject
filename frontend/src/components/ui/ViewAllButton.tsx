import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

type Props = {
  href?: string
  to?: string
  label?: string
}

export function ViewAllButton({ href, to, label = 'View all' }: Props) {
  const reduce = useReducedMotion()
  const className =
    'group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-[2px] border border-accent/50 bg-accent/15 px-8 text-[0.85rem] font-bold uppercase tracking-[0.12em] text-paper no-underline shadow-glow-sm'

  const inner = (
    <>
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        aria-hidden
      />
      <span className="relative">{label}</span>
      <motion.span
        className="relative inline-block"
        aria-hidden
        animate={reduce ? undefined : { x: [0, 4, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        →
      </motion.span>
    </>
  )

  return (
    <div className="mt-8 flex justify-center">
      {to ? (
        <motion.div
          className={className}
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.98 }}
          animate={
            reduce
              ? undefined
              : {
                  boxShadow: [
                    '0 0 0 rgba(227,28,35,0)',
                    '0 0 28px rgba(227,28,35,0.4)',
                    '0 0 0 rgba(227,28,35,0)',
                  ],
                }
          }
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
            boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <Link to={to} className="relative z-[1] inline-flex items-center gap-2 text-inherit no-underline">
            {inner}
          </Link>
        </motion.div>
      ) : (
        <motion.a
          href={href ?? '#'}
          className={className}
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.98 }}
          animate={
            reduce
              ? undefined
              : {
                  boxShadow: [
                    '0 0 0 rgba(227,28,35,0)',
                    '0 0 28px rgba(227,28,35,0.4)',
                    '0 0 0 rgba(227,28,35,0)',
                  ],
                }
          }
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
            boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {inner}
        </motion.a>
      )}
    </div>
  )
}

export function BrushStroke({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`brush-stroke ${className}`.trim()}
      viewBox="0 0 1200 48"
      fill="none"
      aria-hidden
      preserveAspectRatio="none"
    >
      <path
        fill="currentColor"
        d="M8 28c92-18 188-22 286-16 74 4 142 14 216 8 88-8 168-22 258-14 96 8 188 26 286 14 52-6 98-16 138-8 4 14-18 18-42 20-110 10-214-8-322-6-98 2-190 22-288 16-86-6-168-24-256-18-62 4-122 16-184 10-32-4-62-12-90-18 0 8 8 14 18 12z"
      />
    </svg>
  )
}

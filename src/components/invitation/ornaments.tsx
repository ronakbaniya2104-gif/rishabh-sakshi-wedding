import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ElementType, ReactNode } from 'react'

/* ── Scroll reveal ─────────────────────────────────────────────────────────── */

export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  style,
}: {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      const timer = window.setTimeout(() => setShown(true), 0)
      return () => window.clearTimeout(timer)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={{ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

/* ── Ornaments ─────────────────────────────────────────────────────────────── */

export function Divider({ className = '', tone = 'gold' }: { className?: string; tone?: 'gold' | 'ivory' }) {
  return (
    <div className={`divider divider--${tone} ${className}`} aria-hidden="true">
      <span className="divider__line" />
      <svg viewBox="0 0 64 20" className="divider__motif">
        <path
          d="M32 2c3 4 3 8 0 16-3-8-3-12 0-16Z"
          fill="currentColor"
          opacity=".9"
        />
        <path d="M32 10c6-6 12-6 18-2-6 4-12 4-18 2Zm0 0c-6-6-12-6-18-2 6 4 12 4 18 2Z" fill="currentColor" opacity=".55" />
        <circle cx="6" cy="10" r="1.6" fill="currentColor" />
        <circle cx="58" cy="10" r="1.6" fill="currentColor" />
      </svg>
      <span className="divider__line" />
    </div>
  )
}

export function Diamond({ className = '' }: { className?: string }) {
  return <span className={`diamond ${className}`} aria-hidden="true" />
}

/** A delicate line-art botanical sprig, used sparingly near headings and frames. */
export function Sprig({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 160"
      className={`sprig ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M20 155C40 120 52 82 58 8" />
      <path d="M50 70c-14-6-24-2-30 8 12 4 22 2 30-8Z" />
      <path d="M53 48c12-10 24-10 32-2-10 8-22 8-32 2Z" />
      <path d="M44 98c-12-2-20 4-24 14 10 2 18-2 24-14Z" />
      <path d="M47 86c12-6 22-4 28 4-10 6-20 4-28-4Z" />
      <path d="M56 28c-8-8-16-8-22-2 6 6 14 6 22 2Z" />
      <circle cx="58" cy="7" r="3" />
      <circle cx="86" cy="45" r="2" />
      <circle cx="18" cy="79" r="2" />
      <path d="M36 128c-10 0-16 6-18 14 8 0 14-6 18-14Z" />
    </svg>
  )
}

/** A small lotus mark. */
export function Lotus({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M32 4c6 8 6 18 0 30-6-12-6-22 0-30Z" />
      <path d="M32 34c-4-10-12-16-22-16 2 10 10 16 22 16Zm0 0c4-10 12-16 22-16-2 10-10 16-22 16Z" />
      <path d="M32 34C24 28 12 28 2 32c10 4 22 4 30 2Zm0 0c8-6 20-6 30-2-10 4-22 4-30 2Z" />
    </svg>
  )
}

/** Kalash finial that crowns the architectural windows. */
export function Finial({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden="true" fill="currentColor">
      <circle cx="20" cy="5" r="3" />
      <path d="M20 9c-1.5 3-1.5 5 0 7 1.5-2 1.5-4 0-7Z" />
      <path d="M12 26c0-6 4-10 8-10s8 4 8 10c0 3-3.5 5-8 5s-8-2-8-5Z" opacity=".9" />
      <rect x="10" y="32" width="20" height="2.5" rx="1" />
      <path d="M6 40c4-3 9-4 14-4s10 1 14 4H6Z" opacity=".8" />
      <rect x="4" y="41" width="32" height="2" rx="1" opacity=".7" />
    </svg>
  )
}

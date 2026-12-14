import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { cdn, wedding } from '@/config/wedding'

/** Deterministic pseudo-random numbers so server and client render identically. */
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  // Round so every JS engine produces identical style strings.
  return Math.round((x - Math.floor(x)) * 1000) / 1000
}

const LANTERNS = Array.from({ length: 26 }, (_, i) => {
  const depth = seeded(i, 1) // 0 = far, 1 = near
  const r = (n: number) => Math.round(n * 10) / 10
  return {
    left: r(4 + seeded(i, 2) * 92),
    bottom: r(12 + seeded(i, 3) * 34),
    size: r(7 + depth * 15),
    duration: r(26 + (1 - depth) * 22 + seeded(i, 4) * 8),
    delay: r(0.8 + i * 0.55 + seeded(i, 5) * 1.5),
    drift: r((seeded(i, 6) - 0.5) * 90),
    blur: depth < 0.3 ? 1.2 : depth > 0.85 ? 0.6 : 0,
    flicker: r(2.6 + seeded(i, 7) * 2.4),
  }
})

function Lanterns() {
  return (
    <div className="lanterns" aria-hidden="true">
      {LANTERNS.map((l, i) => (
        <span
          key={i}
          className="lantern"
          style={
            {
              left: `${l.left}%`,
              bottom: `${l.bottom}%`,
              '--size': `${l.size}px`,
              '--dur': `${l.duration}s`,
              '--delay': `${l.delay}s`,
              '--drift': `${l.drift}px`,
              '--blur': `${l.blur}px`,
              '--flicker': `${l.flicker}s`,
            } as CSSProperties
          }
        >
          <span className="lantern__body" />
        </span>
      ))}
    </div>
  )
}

export function Hero() {
  const { couple, hero } = wedding
  const bg = useRef<HTMLDivElement>(null)

  // Subtle parallax on the palace as the guest begins to scroll.
  useEffect(() => {
    const el = bg.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight * 1.2)
        el.style.transform = `translate3d(0, ${y * 0.28}px, 0) scale(${1 + y * 0.00008})`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="welcome" className="hero" aria-label="Welcome">
      <div className="hero__bg" ref={bg}>
        <picture>
          <source
            media="(max-aspect-ratio: 4/5)"
            srcSet={`${cdn(hero.imageTall, 640, 80)} 640w, ${cdn(hero.imageTall, 960, 80)} 960w`}
            sizes="100vw"
          />
          <img
            className="hero__img"
            src={cdn(hero.imageWide, 1600, 80)}
            srcSet={[960, 1600, 2400].map((w) => `${cdn(hero.imageWide, w, 80)} ${w}w`).join(', ')}
            sizes="100vw"
            alt="A royal Indian haveli glowing beneath a blue evening sky as sky lanterns float upward"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <Lanterns />
      <div className="hero__light" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__blessing">{hero.blessing}</p>
        <h1 className="hero__names">
          <span className="hero__name hero__name--1">{couple.groom}</span>
          <span className="hero__amp">&amp;</span>
          <span className="hero__name hero__name--2">{couple.bride}</span>
        </h1>
        <div className="hero__rule" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <p className="hero__tagline">{hero.tagline}</p>
        <p className="hero__dates">{hero.dates}</p>
      </div>

      <a href="#invitation" className="hero__scroll">
        <span>Scroll to explore</span>
        <i aria-hidden="true" />
      </a>

      <svg className="hero__arcade" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60V40 Q30 8 60 40 Q90 8 120 40 Q150 8 180 40 Q210 8 240 40 Q270 8 300 40 Q330 8 360 40 Q390 8 420 40 Q450 8 480 40 Q510 8 540 40 Q570 8 600 40 Q630 8 660 40 Q690 0 720 28 Q750 0 780 40 Q810 8 840 40 Q870 8 900 40 Q930 8 960 40 Q990 8 1020 40 Q1050 8 1080 40 Q1110 8 1140 40 Q1170 8 1200 40 Q1230 8 1260 40 Q1290 8 1320 40 Q1350 8 1380 40 Q1410 8 1440 40 V60 Z" />
      </svg>
    </section>
  )
}

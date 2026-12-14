import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Menu, Music2, VolumeX } from 'lucide-react'
import { sections } from '@/config/wedding'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useMusic } from './music'

function useScrollState() {
  const [progress, setProgress] = useState(0)
  const [pastHero, setPastHero] = useState(false)
  const [active, setActive] = useState<string>('welcome')

  useEffect(() => {
    let frame = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      setPastHero(window.scrollY > window.innerHeight * 0.7)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      io.disconnect()
    }
  }, [])

  return { progress, pastHero, active }
}

function MusicControl() {
  const { status, toggle } = useMusic()
  const [hint, setHint] = useState(true)
  const playing = status === 'playing' || status === 'loading'

  useEffect(() => {
    if (status !== 'idle') {
      const t = setTimeout(() => setHint(false), status === 'unavailable' ? 4000 : 0)
      return () => clearTimeout(t)
    }
  }, [status])

  const label =
    status === 'unavailable'
      ? 'Music is unavailable on this device'
      : playing
        ? 'Pause background music'
        : 'Play background music'

  return (
    <div className="music" data-music-control="">
      <button
        type="button"
        className={`chrome-btn music__btn ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-label={label}
        aria-pressed={playing}
        title={label}
        disabled={status === 'unavailable'}
      >
        {playing ? (
          <span className="music__bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : status === 'unavailable' ? (
          <VolumeX aria-hidden="true" size={18} />
        ) : (
          <Music2 aria-hidden="true" size={18} />
        )}
      </button>
      {status === 'unavailable' ? (
        hint && (
          <span className="music__hint" role="status">
            Music unavailable
          </span>
        )
      ) : (
        hint && (
          <button type="button" className="music__hint" onClick={toggle} tabIndex={-1}>
            Tap anywhere for music
          </button>
        )
      )}
    </div>
  )
}

export function Chrome() {
  const { progress, pastHero, active } = useScrollState()
  const [open, setOpen] = useState(false)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const go = (id: string) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    // Wait for the sheet to release scroll before moving.
    setTimeout(() => el.scrollIntoView({ behavior: reduce.current ? 'auto' : 'smooth', block: 'start' }), 60)
  }

  return (
    <>
      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* Desktop: a quiet dot rail */}
      <nav className={`rail ${pastHero ? 'is-visible' : ''}`} aria-label="Invitation sections">
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={active === s.id ? 'is-active' : ''}
                aria-current={active === s.id ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  go(s.id)
                }}
              >
                <span className="rail__label">{s.label}</span>
                <span className="rail__dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile & tablet: a compact menu */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button type="button" className="chrome-btn menu-btn" aria-label="Open section menu">
            <Menu size={18} aria-hidden="true" />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="sheet-nav">
          <SheetTitle className="sheet-nav__title">Rishabh &amp; Sakshi</SheetTitle>
          <SheetDescription className="sheet-nav__desc">19–20 December 2026</SheetDescription>
          <ul className="sheet-nav__list">
            {sections.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  className={active === s.id ? 'is-active' : ''}
                >
                  <span className="sheet-nav__num">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>

      <MusicControl />

      <button
        type="button"
        className={`chrome-btn totop ${pastHero ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: reduce.current ? 'auto' : 'smooth' })}
        aria-label="Back to top"
        tabIndex={pastHero ? 0 : -1}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
    </>
  )
}

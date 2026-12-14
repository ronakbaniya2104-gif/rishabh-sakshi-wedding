import { useEffect, useState } from 'react'
import { wedding } from '@/config/wedding'
import type { WeddingEvent } from '@/config/wedding'
import { ArchFrame } from './arch-frame'
import { Diamond, Divider, Reveal, Sprig } from './ornaments'

/* ── Countdown ─────────────────────────────────────────────────────────────── */

type Remaining = {
  days: number
  hours: number
  minutes: number
  seconds: number
  total: number
  pastDay: boolean
}

const TARGET = new Date(wedding.countdown.target).getTime()

function remaining(now: number): Remaining {
  const total = Math.max(0, TARGET - now)
  const s = Math.floor(total / 1000)
  return {
    total,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    pastDay: total === 0 && now - TARGET > 1000 * 60 * 60 * 14,
  }
}

function useCountdown() {
  // Start empty so server and client render the same markup, then tick live.
  const [state, setState] = useState<Remaining | null>(null)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const now = Date.now()
      setState(remaining(now))
      if (TARGET - now > 0) timer = setTimeout(tick, 1000 - (now % 1000) + 5)
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  return state
}

function Unit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? '––' : String(value).padStart(2, '0')
  return (
    <div className="count__unit">
      <span className="count__num" key={text}>
        {text}
      </span>
      <span className="count__label">{label}</span>
    </div>
  )
}

export function CountdownSection() {
  const cd = wedding.countdown
  const r = useCountdown()
  const done = r !== null && r.total === 0
  // The celebrations end with the reception on 20 December; after a day, say thank you.
  const pastDay = r !== null && r.pastDay

  return (
    <section id="countdown" className="section section--ivory countdown" aria-labelledby="countdown-title">
      <div className="container-narrow">
        <Reveal>
          <p className="eyebrow">{cd.label}</p>
          <h2 id="countdown-title" className="display-hi display-hi--md">
            {cd.titleHi}
          </h2>
          <p className="countdown__time">{cd.timeLabel}</p>
        </Reveal>

        <Reveal delay={150}>
          {done ? (
            <p className="countdown__arrived" role="status">
              {pastDay ? cd.afterMessage : cd.arrivedMessage}
            </p>
          ) : (
            <div
              className="count"
              role="timer"
              aria-live="off"
              aria-label={
                r
                  ? `${r.days} days, ${r.hours} hours, ${r.minutes} minutes and ${r.seconds} seconds to go`
                  : 'Countdown to the wedding ceremony'
              }
            >
              <Unit value={r?.days ?? null} label="Days" />
              <Diamond className="count__sep" />
              <Unit value={r?.hours ?? null} label="Hours" />
              <Diamond className="count__sep" />
              <Unit value={r?.minutes ?? null} label="Minutes" />
              <Diamond className="count__sep" />
              <Unit value={r?.seconds ?? null} label="Seconds" />
            </div>
          )}
        </Reveal>
      </div>

      <Reveal delay={200} className="countdown__photo container-wide">
        <ArchFrame
          photo={cd.couplePhoto}
          shape="round"
          placeholderTitle={`${wedding.couple.groom} & ${wedding.couple.bride}`}
          placeholderCaption="Couple portrait coming soon"
          sizes="(min-width: 1024px) 64rem, 92vw"
        />
      </Reveal>
    </section>
  )
}

/* ── Celebrations ──────────────────────────────────────────────────────────── */

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  return (
    <Reveal as="article" className={`event ${event.featured ? 'event--featured' : ''}`} delay={(index % 2) * 140}>
      {event.photo && (
        <img
          className="event__photo"
          src={event.photo.src ?? undefined}
          alt={event.photo.alt}
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="event__body">
        <p className="event__num">
          <span>Event</span> {event.number}
        </p>
        <h3 className="event__name" lang="hi">
          {event.nameHi}
        </h3>
        <p className="event__en">{event.nameEn}</p>
        <Divider className="event__divider" />
        <dl className="event__meta">
          <div>
            <dt>Date</dt>
            <dd>{event.dateLabel}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{event.time}</dd>
          </div>
          <div>
            <dt>Venue</dt>
            <dd>
              {event.venue ? (
                <>
                  {event.venue.name}
                  {event.venue.lines.map((l) => (
                    <span key={l} className="block" lang="hi">
                      {l}
                    </span>
                  ))}
                </>
              ) : (
                <span className="event__programme">{wedding.programmeNote}</span>
              )}
            </dd>
          </div>
        </dl>
        {event.poem && (
          <p className="event__poem" lang="hi">
            {event.poem.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        )}
      </div>
    </Reveal>
  )
}

export function DaySection({ day }: { day: 'day1' | 'day2' }) {
  const info = wedding.days[day]
  const events = wedding.events.filter((e) => e.day === day)
  return (
    <section
      id={info.id}
      className={`section day ${day === 'day1' ? 'section--beige' : 'section--ivory'}`}
      aria-labelledby={`${info.id}-title`}
    >
      <div className="container-narrow day__head">
        <Reveal>
          <p className="label-cinzel">{info.label}</p>
          <h2 id={`${info.id}-title`} className="display-hi display-hi--md">
            {info.titleHi}
          </h2>
          <p className="day__date">{info.date}</p>
          <p className="day__intro">{info.intro}</p>
          <Divider className="mt-8" />
        </Reveal>
      </div>
      <div className="events container-wide">
        {events.map((e, i) => (
          <EventCard key={e.id} event={e} index={i} />
        ))}
      </div>
    </section>
  )
}

export function AashirwadSection() {
  const a = wedding.aashirwad
  return (
    <section id="aashirwad" className="section aashirwad" aria-labelledby="aashirwad-title">
      <div className="aashirwad__glow" aria-hidden="true" />
      <div className="aashirwad__grid container-wide">
        <div className="aashirwad__text">
          <Reveal>
            <p className="event__num event__num--light">
              <span>Event</span> {a.number}
            </p>
            <h2 id="aashirwad-title" className="aashirwad__name" lang="hi">
              {a.nameHi}
            </h2>
            <p className="aashirwad__en">{a.nameEn}</p>
          </Reveal>
          <Reveal delay={120}>
            <Divider tone="ivory" className="aashirwad__divider" />
          </Reveal>
          <Reveal delay={180}>
            <dl className="aashirwad__meta">
              <div>
                <dt>Date</dt>
                <dd>{a.dateLabel}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>
                  {a.time}
                  <span className="block aashirwad__note">{a.timeNote}</span>
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={240} className="venue">
            <p className="label-cinzel venue__label">Venue</p>
            <p className="venue__name">{a.venue.name}</p>
            <p className="venue__lines" lang="hi">
              {a.venue.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
            <a className="venue__map" href={a.venue.mapUrl} target="_blank" rel="noreferrer">
              Open in Maps
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
          <Reveal delay={300}>
            <p className="aashirwad__tagline" lang="hi">
              “{a.tagline}”
            </p>
          </Reveal>
        </div>
        {a.photo && (
          <Reveal delay={180} className="aashirwad__photo">
            <ArchFrame photo={a.photo} shape="mughal" tone="burgundy" sizes="(min-width: 1024px) 42vw, 90vw" />
          </Reveal>
        )}
      </div>
      <Sprig className="aashirwad__sprig" />
    </section>
  )
}

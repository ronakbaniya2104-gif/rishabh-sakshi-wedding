import { wedding } from '@/config/wedding'
import { ArchFrame } from './arch-frame'
import { Divider, Lotus, Reveal, Sprig } from './ornaments'

export function InvitationSection() {
  const inv = wedding.invitation
  return (
    <section id="invitation" className="section section--ivory invitation" aria-labelledby="invitation-title">
      <Petals />
      <Sprig className="invitation__sprig invitation__sprig--l" />
      <Sprig className="invitation__sprig invitation__sprig--r" flip />
      <div className="container-narrow">
        <Reveal>
          <Lotus className="lotus-mark" />
          <h2 id="invitation-title" className="display-hi">
            {inv.titleHi}
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="label-cinzel invitation__sang">{inv.titleEn}</p>
          <p className="invitation__date">{inv.date}</p>
        </Reveal>
        <Reveal delay={200}>
          <Divider className="my-10" />
        </Reveal>
        <Reveal delay={240}>
          <p className="eyebrow">{inv.familyLabel}</p>
          <p className="invitation__family">{inv.familyName}</p>
        </Reveal>
        <Reveal delay={300} className="invitation__message">
          {inv.message.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={200}>
          <Divider className="my-10" />
        </Reveal>
        <Reveal className="invitation__hindi">
          {inv.messageHi.map((stanza, i) => (
            <p key={i} lang="hi">
              {stanza.map((line, j) => (
                <span key={j}>{line}</span>
              ))}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/** A few soft petals drifting very slowly — decorative only. */
export function Petals({ count = 7 }: { count?: number }) {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${(i * 37 + 9) % 94}%`,
            animationDelay: `${i * -4.3}s`,
            animationDuration: `${22 + (i % 4) * 5}s`,
          }}
        />
      ))}
    </div>
  )
}

type Person = typeof wedding.bride

export function PersonSection({ person, id, variant }: { person: Person; id: string; variant: 'bride' | 'groom' }) {
  const isBride = variant === 'bride'
  return (
    <section
      id={id}
      className={`section person person--${variant} ${isBride ? 'section--ivory' : 'section--beige'}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="person__grid container-wide">
        <Reveal className="person__frame">
          <ArchFrame
            photo={person.photo}
            shape={isBride ? 'cusped' : 'mughal'}
            tone={isBride ? 'ivory' : 'burgundy'}
            placeholderTitle={person.name}
            sizes="(min-width: 1024px) 34vw, 82vw"
          />
          <Sprig className="person__sprig" flip={!isBride} />
        </Reveal>

        <div className="person__text">
          <Reveal>
            <p className="label-cinzel person__label">{person.label}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="person__honorific" lang="hi">
              {person.honorificHi}
            </p>
            <h2 id={`${id}-title`} className="person__name">
              {person.name}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <Divider className="person__divider" />
          </Reveal>
          <dl className="person__relations">
            {person.relations.map((rel, i) => (
              <Reveal key={rel.label} delay={240 + i * 90} className="person__relation">
                <dt className="eyebrow">{rel.label}</dt>
                <dd lang="hi">
                  {rel.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

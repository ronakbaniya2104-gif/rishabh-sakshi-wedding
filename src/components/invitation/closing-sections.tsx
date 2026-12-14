import { wedding } from '@/config/wedding'
import { Divider, Lotus, Reveal } from './ornaments'
import { Petals } from './intro-sections'

/** Render a family line, softening the place names in parentheses. */
function FamilyLine({ text }: { text: string }) {
  const parts = text.split(/(\([^)]*\))/g).filter(Boolean)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('(') ? (
          <span key={i} className="family__place">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

export function FamilySection() {
  const f = wedding.family
  const [welcome, maternal, vineet] = f.blocks
  return (
    <section id="family" className="section section--ivory family" aria-labelledby="family-title">
      <div className="container-narrow">
        <Reveal>
          <Lotus className="lotus-mark" />
          <h2 id="family-title" className="display-hi display-hi--md">
            {f.titleHi}
          </h2>
          <p className="label-cinzel family__sub">{f.subtitle}</p>
          <Divider className="mt-8" />
        </Reveal>
      </div>

      <div className="family__grid container-wide">
        {[welcome, maternal].map((block, b) => (
          <Reveal key={block.heading} className="family__block" delay={b * 140}>
            <h3 className="family__heading" lang="hi">
              {block.heading}
            </h3>
            {block.groups.map((g, gi) => (
              <div key={gi} className="family__group">
                {g.title && (
                  <p className="family__group-title" lang="hi">
                    {g.title}
                  </p>
                )}
                <ul lang="hi">
                  {g.entries.map((e) => (
                    <li key={e.text}>
                      <FamilyLine text={e.text} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        ))}
      </div>

      {vineet && (
        <Reveal className="family__vineet container-narrow">
          <Divider />
          <h3 className="family__heading" lang="hi">
            {vineet.heading}
          </h3>
          <ul lang="hi">
            {vineet.groups.flatMap((g) => g.entries).map((e) => (
              <li key={e.text}>
                <FamilyLine text={e.text} />
              </li>
            ))}
          </ul>
          {vineet.footer && (
            <p className="family__footer" lang="hi">
              {vineet.footer}
            </p>
          )}
        </Reveal>
      )}
    </section>
  )
}

export function ClosingSection() {
  const c = wedding.closing
  const { couple } = wedding
  return (
    <section id="closing" className="section section--ivory closing" aria-labelledby="closing-title">
      <Petals count={9} />
      <div className="closing__light" aria-hidden="true" />
      <div className="container-wide closing__grid">
        <div className="closing__text">
          <Reveal>
            <p className="display-hi display-hi--sm">{c.titleHi}</p>
            <h2 id="closing-title" className="closing__names">
              <span>{couple.groom}</span>
              <span className="closing__amp">&amp;</span>
              <span>{couple.bride}</span>
            </h2>
            <p className="label-cinzel">{c.label}</p>
          </Reveal>
          <Reveal delay={150}>
            <Divider className="my-8" />
          </Reveal>
          <Reveal delay={200} className="closing__hi">
            {c.invitationHi.map((stanza, i) => (
              <p key={i} lang="hi">
                {stanza.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
            ))}
          </Reveal>
          <Reveal delay={260} className="closing__en">
            <p>
              {c.messageEn.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          </Reveal>
          <Reveal delay={320}>
            <p className="closing__welcome">{c.welcome}</p>
            <p className="closing__tagline" lang="hi">
              {c.tagline}
            </p>
            <p className="closing__address" lang="hi">
              {c.address}
            </p>
          </Reveal>
        </div>
      </div>

      <footer className="closing__footer">
        <span>
          {couple.groom} &amp; {couple.bride}
        </span>
        <span aria-hidden="true">·</span>
        <span>{wedding.hero.dates}</span>
      </footer>
    </section>
  )
}

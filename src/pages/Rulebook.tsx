import { cups, rulebookSections, totalEvents, totalPoints } from '../data/cups'
import { site } from '../data/site'
import { Arrow, Magnetic, PageHero, Reveal } from '../components/ui'

const at = (page: number) => `${site.rulebookUrl}#page=${page}`

export default function Rulebook() {
  return (
    <div className="page">
      <PageHero
        kicker="Rulebook"
        title="Rulebook"
        lead={`The official IICM 9.0 rulebook: definitions, General Championship points, general rules, and the rules, judging criteria and penalties for all ${totalEvents} events.`}
      />
      <div className="container">
        <Reveal className="rb-actions">
          <Magnetic href={site.rulebookUrl} target="_blank" rel="noreferrer">Open the rulebook (PDF) <Arrow /></Magnetic>
          <a className="btn btn--ghost" href={site.rulebookUrl} download="IICM-9.0-Rulebook.pdf">Download</a>
          <span className="muted rb-meta">111 pages · about 29 MB · updated {site.rulebookUpdated}</span>
        </Reveal>

        <Reveal className="rb-sections">
          {rulebookSections.map((s) => (
            <a key={s.label} href={at(s.page)} target="_blank" rel="noreferrer">
              <span>{s.label}</span>
              <span className="rb-page">p. {s.page}</span>
            </a>
          ))}
        </Reveal>

        <div className="section-head" style={{ marginTop: 56 }}>
          <div>
            <p className="eyebrow">By cup</p>
            <h2 className="display">13 cups, {totalPoints.toLocaleString("en-IN")} points</h2>
          </div>
        </div>

        <div className="rb-cups">
          {cups.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 60} className="rb-cup frost">
              <a className="rb-cup__head" href={at(c.page)} target="_blank" rel="noreferrer">
                <h3>{c.name}</h3>
                <span>{c.points} pts · p. {c.page}</span>
              </a>
              <ul>
                {c.events.map((e) => (
                  <li key={e.name}>
                    <a href={at(e.page)} target="_blank" rel="noreferrer">
                      <span>{e.name}</span>
                      <span className="rb-page">{e.points} · p. {e.page}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="muted" style={{ marginTop: 40, fontSize: 14 }}>
          Questions about a rule? Write to <a href={`mailto:${site.email}?subject=IICM%209.0%20rulebook`} style={{ color: 'var(--snow)', textDecoration: 'underline' }}>{site.email}</a>.
        </p>
      </div>
    </div>
  )
}

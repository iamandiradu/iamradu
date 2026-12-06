import { Brand } from './components/Brand'
import { DuckSchematic } from './components/DuckSchematic'
import { Sheet } from './components/Sheet'
import { appendix, profile, projects, specs, talks } from './content'

const pad = (n: number) => String(n).padStart(2, '0')

function App() {
  const contactHref = profile.email ? `mailto:${profile.email}` : profile.github

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <nav className="topbar" aria-label="Main">
        <a href="#top" className="topbar__home"><Brand /></a>
        <ul>
          <li><a href="#specs">Specs</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#talks">Talks</a></li>
          <li><a href="#appendix">Appendix</a></li>
        </ul>
        <a href="#contact" className="tag">REV C · open to collabs</a>
      </nav>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero__text">
            <p className="kicker">DWG NO. RI-001 · SHEET 01 OF 05</p>
            <h1>{profile.name}</h1>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__intro">{profile.intro}</p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="#work">View drawings</a>
              <a className="btn" href="#contact">Start a collab</a>
            </div>
          </div>
          <figure className="hero__figure">
            <DuckSchematic />
            <figcaption>FIG. 0 · Senior debugging engineer</figcaption>
          </figure>
        </section>

        <Sheet id="specs" sheet="02" title="Specification">
          <dl className="specs">
            {specs.map((s) => (
              <div key={s.label} className="specs__row">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </Sheet>

        <Sheet id="work" sheet="03" title="Drawings">
          <ol className="figures">
            {projects.map((p, i) => (
              <li key={p.title} className="figure">
                <span className="figure__corner" aria-hidden="true" />
                <p className="figure__no">
                  FIG. {pad(i + 1)}
                  {p.tag && <span className="figure__tag">{p.tag}</span>}
                </p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="chips" aria-label="Stack">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="figure__links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site →</a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Source →</a>}
                </div>
              </li>
            ))}
          </ol>
        </Sheet>

        <Sheet id="talks" sheet="04" title="Field tests">
          <ol className="log">
            {talks.map((t) => (
              <li key={t.title} className="log__entry">
                <span className="log__when">{t.when}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p className="log__where">{t.where}</p>
                  {t.notes && (
                    <ul className="log__notes" aria-label="Takeaways">
                      {t.notes.map((n) => <li key={n}>{n}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Sheet>

        <Sheet id="appendix" sheet="05" title="Appendix: off the clock">
          <div className="appendix">
            {appendix.map((a) => (
              <article key={a.code} className="appendix__item">
                <span className="appendix__code">{a.code}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </Sheet>
      </main>

      <footer id="contact" className="titleblock">
        <div className="titleblock__cell titleblock__cell--wide">
          <span className="titleblock__label">Project</span>
          <span className="titleblock__big">Your idea, co-built</span>
        </div>
        <div className="titleblock__cell">
          <span className="titleblock__label">Drawn by</span>
          <span>{profile.name}</span>
        </div>
        <div className="titleblock__cell">
          <span className="titleblock__label">Studio</span>
          <Brand />
        </div>
        <div className="titleblock__cell">
          <span className="titleblock__label">Links</span>
          <span className="titleblock__links">
            <a href={profile.github}>GitHub</a>
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
            {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          </span>
        </div>
        <a className="titleblock__rev" href={contactHref}>
          REV C · Seeking co-builders, side quests and good problems → say hi
        </a>
      </footer>
    </>
  )
}

export default App

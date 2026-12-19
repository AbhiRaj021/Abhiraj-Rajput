import { useState } from 'react'
import { CONFIG, projects, filters, skills, ways, timeline, steps } from './data'

const Arrow = () => <span aria-hidden="true">→</span>

function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <a className="brand" href="#top">
        <span className="brand-name">{CONFIG.name}</span>
        <span className="brand-sub">/ {CONFIG.brand.toUpperCase()}</span>
      </a>
      <div className="nav-r">
        {CONFIG.resume && <a className="nav-link" href={CONFIG.resume}>Resume</a>}
        <a className="nav-link" href={CONFIG.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn btn-signal btn-sm" href="#contact">Book a call</a>
      </div>
    </nav>
  )
}

function Hero() {
  const live = projects.filter((p) => p.featured).slice(0, 3)
  return (
    <header className="hero" id="top">
      <div className="hero-l">
        <h1>I turn ideas into <span className="hl">apps people</span> actually use.</h1>
        <p className="lede">
          Full-stack web apps, AI tools and dashboards, from the first call to a live URL.{' '}
          <b>I take the whole thing off your plate</b>: design, build, launch, and the fixes after.
        </p>
        <div className="cta">
          <a className="btn btn-signal" href="#contact">Book a 20-min call <Arrow /></a>
          <a className="btn btn-ghost" href="#work">See my work</a>
        </div>
        <p className="mono small muted">Open to client projects and full-time roles · Replies within 24h</p>
        <div className="stat">
          <span className="stat-n">3+</span>
          <span>years building healthcare, EdTech, SaaS and real estate products. Now full-stack at {CONFIG.brand}, open to new roles.</span>
        </div>
      </div>
      <aside className="board" aria-label="Ship board: status of my products">
        <div className="board-h mono"><span><i className="dot" /> SHIP BOARD</span><span>UPDATED {CONFIG.updated}</span></div>
        {live.map((p) => (
          <a key={p.id} className="board-row" href={p.live || p.code || '#work'} target={p.live || p.code ? '_blank' : undefined} rel="noreferrer">
            <div>
              <h3>{p.name}</h3>
              <p className="board-tag">{p.tag}</p>
              <p className="board-desc">{p.desc}</p>
              <div className="chips">{p.stack.map((s) => <span key={s} className="chip chip-dark">{s}</span>)}</div>
            </div>
            <span className={`live mono ${p.live ? '' : 'priv'}`}>{p.live ? 'LIVE · WEB' : p.code ? 'OPEN SOURCE' : 'IN PRODUCTION'}</span>
          </a>
        ))}
        <div className="board-f mono"><span>TAP A PROJECT TO OPEN IT</span><a href="#work">SEE ALL PROJECTS <Arrow /></a></div>
      </aside>
    </header>
  )
}

function Strip() {
  return (
    <div className="strip">
      <span className="mono muted">Built with and for</span>
      <div className="strip-items"><b>Evolvex</b><b>Qcentrio</b><b>CareerJetty</b><b>InterviewCafe</b></div>
    </div>
  )
}

function Featured() {
  const feat = projects.filter((p) => p.featured)
  return (
    <section className="sec" id="mine">
      <h2>Featured work.</h2>
      <p className="sub">Products I built or owned modules in. Real users, real code.</p>
      <div className="feat-grid">
        {feat.map((p, i) => (
          <article key={p.id} className={`feat ${i === 0 ? 'feat-dark' : ''}`}>
            <span className="mono small">{p.cat.toUpperCase()} · {p.year}</span>
            <h3>{p.name}</h3>
            <p className="feat-tag">{p.tag}</p>
            <p>{p.desc}</p>
            <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            <div className="cta">
              {p.live && <a className="btn btn-signal btn-sm" href={p.live} target="_blank" rel="noreferrer">Open live <Arrow /></a>}
              {p.code && <a className="btn btn-ghost btn-sm" href={p.code} target="_blank" rel="noreferrer">Code</a>}
              {p.note && <span className="mono small muted">{p.note}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Work() {
  const [f, setF] = useState('All')
  const [all, setAll] = useState(false)
  const list = projects.filter((p) => f === 'All' || p.cat === f)
  const shown = all ? list : list.slice(0, 6)
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.cat === c).length)
  return (
    <section className="sec" id="work">
      <h2>Projects I've shipped.</h2>
      <p className="sub">Products, tools and assignments. Most I took from blank repo to a live URL.</p>
      <div className="filters" role="tablist">
        {filters.map((c) => (
          <button key={c} role="tab" aria-selected={f === c} className={`filter ${f === c ? 'on' : ''}`} onClick={() => { setF(c); setAll(false) }}>
            {c} <span className="mono">{count(c)}</span>
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => (
          <article key={p.id} className="card">
            <div className="card-top mono small"><span>{p.year}</span><span>{p.cat}</span></div>
            <h3>{p.name}</h3>
            <p className="feat-tag">{p.tag}</p>
            <p>{p.desc}</p>
            <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            <div className="card-links">
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Try it <Arrow /></a>}
              {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code</a>}
            </div>
          </article>
        ))}
      </div>
      <div className="more">
        {list.length > 6 && <button className="btn btn-ghost" onClick={() => setAll(!all)}>{all ? 'Show fewer' : 'Show more projects'}</button>}
        <a className="btn btn-ghost" href={`${CONFIG.github}?tab=repositories`} target="_blank" rel="noreferrer">Full list on GitHub <Arrow /></a>
      </div>
    </section>
  )
}

function Skills() {
  const [id, setId] = useState(skills[0].id)
  const s = skills.find((x) => x.id === id)
  return (
    <section className="sec" id="skills">
      <h2>What I can build, and the tools behind it.</h2>
      <p className="sub">Pick what you need in plain words. The black panel shows the exact tools and the real projects that prove it.</p>
      <div className="skills">
        <div className="skill-list" role="tablist">
          {skills.map((x) => (
            <button key={x.id} role="tab" aria-selected={id === x.id} className={`skill-btn ${id === x.id ? 'on' : ''}`} onClick={() => setId(x.id)}>
              <b>{x.label}</b><span>{x.sub}</span>
            </button>
          ))}
        </div>
        <div className="panel">
          <span className="mono small night-muted">{s.label} · where I used it</span>
          <h3>{s.headline}</h3>
          <p className="night-muted">{s.body}</p>
          {s.groups.map(([g, items]) => (
            <div key={g} className="grp">
              <span className="mono small night-muted">{g}</span>
              <div className="chips">{items.map((i) => <span key={i} className="chip chip-dark">{i}</span>)}</div>
            </div>
          ))}
          <hr />
          <span className="mono small night-muted">Shipped in real projects, not just a skill list</span>
          <div className="proof">
            {s.proof.map(([n, d, t]) => (
              <div key={n} className="proof-i"><b>{n}</b><p>{d}</p><div className="chips">{t.map((x) => <span key={x} className="chip chip-dark">{x}</span>)}</div></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Ways() {
  return (
    <section className="sec" id="services">
      <h2>Bring the idea. Leave with a product.</h2>
      <p className="sub">Four ways to work together. Clear scope, clear timeline, and you own all the code.</p>
      <div className="ways">
        {ways.map((w) => (
          <article key={w.title} className="way">
            <span className="mono small signal">{w.for.toUpperCase()}</span>
            <h3>{w.title}</h3>
            <p>{w.desc}</p>
            <ul>{w.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <div className="way-f"><b>{w.time}</b><span className="muted">{w.unit}</span></div>
            <a className="btn btn-ghost btn-sm" href="#contact">Let's talk about this <Arrow /></a>
          </article>
        ))}
      </div>
      <p className="note">Built with whatever ships fastest for you: React, Next.js, TypeScript, Node, Firebase, Vercel.</p>
    </section>
  )
}

function Journey() {
  return (
    <section className="sec" id="journey">
      <h2>Three years of shipping.</h2>
      <p className="sub">Four teams, from frontend intern-level tasks to owning modules end to end.</p>
      <ol className="tl">
        {timeline.map(([y, t, d]) => (
          <li key={y}><span className="tl-y mono">{y}</span><div><h3>{t}</h3><p>{d}</p></div></li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const d = new FormData(e.target)
    const body = `${d.get('message')}\n\n— ${d.get('name')} (${d.get('email')})`
    if (CONFIG.email) {
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`
      setSent(true)
    } else {
      window.open(`${CONFIG.github}`, '_blank')
    }
  }
  return (
    <section className="sec night" id="contact">
      <h2>Let's talk. Pick whatever's easiest.</h2>
      <p className="sub night-muted">Book a call, message me, or check my work first on the platforms you already trust.</p>
      <div className="contact">
        <div>
          <h3>Book a free 20-minute call</h3>
          <div className="chips"><span className="chip chip-dark">20 min</span><span className="chip chip-dark">Google Meet</span><span className="chip chip-dark">Your time zone</span></div>
          <p className="mono small night-muted" style={{ marginTop: 28 }}>What happens when you reach out:</p>
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        </div>
        <form onSubmit={submit}>
          <h3>Send me a message</h3>
          <p className="night-muted small">I reply within 24 hours</p>
          <label>Full name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Tell me about your project<textarea name="message" rows="4" required /></label>
          <button className="btn btn-signal" type="submit">{sent ? 'Opening your email app…' : 'Send message'}</button>
        </form>
      </div>
      <div className="links">
        <a href={CONFIG.github} target="_blank" rel="noreferrer"><b>GitHub</b><span>Code and open-source work</span></a>
        {CONFIG.linkedin && <a href={CONFIG.linkedin} target="_blank" rel="noreferrer"><b>LinkedIn</b><span>Full-time and contract roles</span></a>}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Strip />
      <Featured />
      <Work />
      <Skills />
      <Ways />
      <Journey />
      <Contact />
      <footer className="foot mono small">
        <span>© {new Date().getFullYear()} {CONFIG.name} · {CONFIG.location}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

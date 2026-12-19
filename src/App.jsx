import { useEffect, useRef, useState } from 'react'
import { CONFIG, projects, kinds, FIRST_ROWS, withLogos, tabs, svc, journey, steps, explore } from './data'

const SPRITE = `<symbol id="arr" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"></path></symbol><symbol id="right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></symbol><symbol id="check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></symbol><symbol id="mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></symbol><symbol id="dl" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"></path></symbol><symbol id="cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path></symbol><symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></symbol><symbol id="video" viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"></rect><path d="m16 10 5-3v10l-5-3"></path></symbol><symbol id="bell" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"></path></symbol><symbol id="doc" viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><path d="M14 3v6h6M8 13h8M8 17h5"></path></symbol><symbol id="phone" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.5"></rect><path d="M11 18h2"></path></symbol><symbol id="globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></symbol><symbol id="db" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"></ellipse><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"></path></symbol><symbol id="spark" viewBox="0 0 24 24"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"></path></symbol><symbol id="card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M2 10h20M6 15h4"></path></symbol><symbol id="pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></symbol><symbol id="rocket" viewBox="0 0 24 24"><path d="M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 9-5c0 3-1 7-5 9a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.6-1 5 0 5 0M12 15v5s3-.6 4-2c1-1.6 0-5 0-5M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2"></path></symbol><symbol id="wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"></path></symbol><symbol id="plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"></path></symbol><symbol id="star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"></path></symbol>`

const I = ({ n, s }) => (
  <svg className="i" style={s ? { width: s, height: s } : undefined} aria-hidden="true"><use href={`#${n}`} /></svg>
)
const Chev = ({ up }) => (
  <svg className={`dn${up ? ' up' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
)
const Brand = ({ n, s = 20, c = '#fff' }) => {
  const p = {
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  }[n]
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
}

const mailto = (subject, body = '') =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

function useChrome() {
  const [on, setOn] = useState(false)
  const prog = useRef(null)
  useEffect(() => {
    const fn = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (prog.current) prog.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`
      const c = document.getElementById('contact')
      const nearContact = c ? c.getBoundingClientRect().top < window.innerHeight * 0.6 : false
      setOn(h.scrollTop > 700 && !nearContact)
    }
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    window.addEventListener('resize', fn)
    return () => { window.removeEventListener('scroll', fn); window.removeEventListener('resize', fn) }
  }, [])
  return [on, prog]
}

function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sel = '.with,.shead,.case,.rt,.kinds,.idx .ir,.skills,.svc > div,.stop,.book,.hc,.cj-block,.ft'
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target) } }), { threshold: 0.08, rootMargin: '0px 0px -4% 0px' })
    const seen = new WeakSet()
    const scan = () => document.querySelectorAll(sel).forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add('rv'); io.observe(el)
    })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

function Nav() {
  return (
    <nav className="nav">
      <a href="#" className="logo">
        <span className="mark photo mono-av">{CONFIG.initial}</span>
        <span className="name">{CONFIG.name}</span>
        <span className="studio">/ {CONFIG.studio}</span>
      </a>
      <div className="links">
        <a href="#apps">Projects</a>
        <a href="#work">Client work</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="navr">
        <a className="navbtn" href={CONFIG.resume} download><I n="dl" s="16px" />Resume</a>
        <a className="navbtn solid" href="#contact"><span className="dot" />Book a call</a>
      </div>
    </nav>
  )
}

const Tag = ({ p }) => {
  const t = p.live ? ['t-live', 'Live · Web'] : p.note ? ['t-live', 'Client work'] : ['t-live', 'Open source']
  return <span className={`tag ${t[0]}`}>{t[1]}</span>
}

const boardRows = [
  { id: 'jira', pts: ['Feature spec in, implementation plan out', 'Project history of past plans', 'Built in TypeScript on Vercel'] },
  { id: 'gemini', pts: ['Gemini-style chat interface', 'Phone-number OTP sign-in', 'Rebuilt from scratch in TypeScript'] },
  { id: 'codechat', pts: ['Live shared code editor', 'C++, Java, Python and JavaScript', 'Real-time with Socket.io'] },
]
const byId = (id) => projects.find((p) => p.id === id)
const stackOf = { jira: ['TypeScript', 'React', 'AI'], gemini: ['TypeScript', 'React', 'Gemini'], codechat: ['JavaScript', 'Socket.io', 'Node'] }
const descOf = { jira: 'AI-assisted sprint planning', gemini: 'A Gemini-style chat interface', codechat: 'Collaborative code editor' }

function Hero() {
  return (
    <header className="hero">
      <div>
        <h1>I turn ideas into <em>apps people</em> actually use.</h1>
        <p className="lede">Web platforms, AI tools and dashboards, from the first call to a live URL. <b>I take the whole thing off your plate</b>: design, build, launch, and the fixes after.</p>
        <div className="ctas">
          <a className="btn primary" href="#contact"><I n="cal" />Book a 20-min call</a>
          <a className="btn ghost" href={CONFIG.resume} download><I n="dl" />Download resume</a>
        </div>
        <p className="sub"><span className="subav"><span className="mono-av">{CONFIG.initial}</span><i className="dot" /></span>Open to client projects and full-time roles · Replies within 24h</p>
        <p className="record"><b>3+</b> years building healthcare, EdTech, SaaS and real estate products, <b>4</b> teams, and <b>9</b> live web projects on Vercel. Now full-stack in {CONFIG.location.split(',')[0]}.</p>
      </div>
      <div className="board">
        <div className="bhead"><b>● SHIP BOARD</b><span>UPDATED {CONFIG.updated}</span></div>
        {boardRows.map((r) => {
          const p = byId(r.id)
          return (
            <a key={r.id} className="row" href={p.live} target="_blank" rel="noreferrer">
              <span className="ico tile" style={{ background: p.color }}>{p.letter}</span>
              <div>
                <div className="pname">{p.id === 'jira' ? 'Jira AI Planner' : p.id === 'gemini' ? 'Gemini Clone' : 'Code & Chat App'}</div>
                <div className="pdesc">{descOf[r.id]}</div>
                <ul className="ppoints">{r.pts.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="pstack">{stackOf[r.id].map((x) => <span key={x}>{x}</span>)}</div>
              </div>
              <span className="tag t-live">Live · Web</span>
            </a>
          )
        })}
        <div className="bfoot"><span>TAP A PROJECT TO OPEN IT LIVE</span><a href="#work">SEE ALL {projects.length} PROJECTS →</a></div>
      </div>
    </header>
  )
}

function With() {
  return (
    <div className="with">
      <span>Built products with and for</span>
      <div className="items">
        {withLogos.map(([l, c, n]) => (
          <a key={n} className="wl" href="#work"><span className="wlogo" style={{ background: c, color: '#fff', fontWeight: 800 }}>{l}</span><span className="wname">{n}</span></a>
        ))}
        <a className="wl" href={CONFIG.github} target="_blank" rel="noreferrer"><span className="wlogo" style={{ background: '#181717' }}><Brand n="github" s={18} /></span><span className="wname">Open source</span></a>
      </div>
    </div>
  )
}

const Mock = ({ mk, rows = 4, laptop }) =>
  laptop ? (
    <div className="rtshot mock" style={{ '--mk': mk }}>
      <div className="side"><i className="hd" style={{ width: '60%' }} /><i /><i /><i /><i style={{ width: '70%' }} /></div>
      <div className="col"><i className="hd" /><div className="bx" /><i /><i style={{ width: '80%' }} /><div className="bx s" /></div>
      <div className="col"><i className="hd" style={{ width: '50%' }} /><div className="bx s" /><div className="bx s" /><i /><i style={{ width: '60%' }} /></div>
    </div>
  ) : (
    <div className="mock" style={{ '--mk': mk }}>
      <i className="hd" />
      <div className="bx" />
      {Array.from({ length: rows }).map((_, k) => <i key={k} style={{ width: `${90 - k * 12}%` }} />)}
      <div className="bx s" />
      <div className="bt" />
    </div>
  )

function Apps() {
  return (
    <section id="apps">
      <div className="shead">
        <h2>Live projects. <em>Go try them.</em></h2>
        <p>Built end to end by me and deployed on Vercel. Open them, click around, read the code on GitHub.</p>
      </div>
      <div className="cases">
        <article className="case c1">
          <div className="top">
            <div><h3>Jira AI Planner</h3><div className="kind">Web · AI product · TypeScript</div></div>
            <a className="open" href="https://jira-ai-planner.vercel.app" target="_blank" rel="noreferrer"><I n="arr" /></a>
          </div>
          <div className="cblock">
            <ul className="cpoints">
              <li>Describe a feature: name, platform, goal</li>
              <li>Get an AI-generated implementation plan</li>
              <li>Project history of past plans</li>
              <li>Built for Jira-style workflows</li>
              <li>Live on Vercel</li>
            </ul>
          </div>
          <div className="phone"><Mock mk="#2b5fd9" /></div>
          <div className="story">
            <p className="q">“Turns a feature idea into a plan the team can start on.”</p>
            <a className="try" href="https://jira-ai-planner.vercel.app" target="_blank" rel="noreferrer"><I n="arr" s="16px" />Open the live app</a>
          </div>
        </article>
        <article className="case c2">
          <div className="top">
            <div><h3>Gemini Clone</h3><div className="kind">Web · Chat interface · TypeScript</div></div>
            <a className="open" href="https://gemini-clone-psi-sage.vercel.app" target="_blank" rel="noreferrer"><I n="arr" /></a>
          </div>
          <div className="cblock">
            <ul className="cpoints">
              <li>Gemini-style conversational interface</li>
              <li>Phone-number OTP sign-in screen</li>
              <li>Rebuilt from scratch, not a template</li>
              <li>Responsive, dark UI</li>
              <li>Live on Vercel</li>
            </ul>
          </div>
          <div className="phone"><Mock mk="#4a6bf0" rows={3} /></div>
          <div className="story">
            <p className="q">“A chat interface rebuilt from the ground up.”</p>
            <a className="try" href="https://gemini-clone-psi-sage.vercel.app" target="_blank" rel="noreferrer"><I n="arr" s="16px" />Open the live app</a>
          </div>
        </article>
      </div>
      <article className="rt">
        <div className="txt">
          <span className="status s-live">Live on Vercel</span>
          <div className="rthead"><span className="rticon tile" style={{ background: '#1f2937' }}>C</span><h3>Code &amp; Chat App</h3></div>
          <p>A real-time collaborative code editor: participants instruct, evaluate and collaborate in one shared session, with support for C++, Java, Python and JavaScript.</p>
          <ul className="rtpoints">
            <li>Live shared editor</li>
            <li>C++, Java, Python, JavaScript</li>
            <li>Instruct and evaluate flow</li>
            <li>Real-time with Socket.io</li>
          </ul>
          <div className="chips"><span className="chip">JavaScript</span><span className="chip">Node.js</span><span className="chip">Socket.io</span><span className="chip">Vercel</span></div>
          <div className="rtlinks"><a className="try" href="https://code-and-chat-app.vercel.app" target="_blank" rel="noreferrer"><I n="arr" s="16px" />Open the live app</a></div>
        </div>
        <div className="rtvis"><Mock mk="#1f2937" laptop /></div>
        <a className="open rt-open" href="https://code-and-chat-app.vercel.app" target="_blank" rel="noreferrer"><I n="arr" /></a>
      </article>
    </section>
  )
}

function Row({ p }) {
  const link = p.live || p.code
  return (
    <div className={`ir ${p.hl ? 'hl' : ''}`}>
      <span className="yr">{p.yr}</span>
      <div className="appn">
        <span className="aico" style={{ background: p.color }}>{p.letter}</span>
        <div><h3>{p.id === 'jira' ? 'Jira AI Planner' : p.id === 'codechat' ? 'Code & Chat App' : p.id === 'sales' ? 'SalesRobot' : p.id === 'eternity' ? 'Eternity' : p.id === 'feeble' ? 'Feeble' : NAMES[p.id]}</h3><div className="cat">{p.cat}</div></div>
      </div>
      <p className="out">{p.out[0]}<b>{p.out[1]}</b>{p.out[2]}</p>
      <div className="plats">{p.plats.map((x) => <span key={x} className="plat">{x}</span>)}</div>
      {link ? (
        <a className="act" href={link} target="_blank" rel="noreferrer">{p.live ? 'Try it' : 'View code'} <I n="arr" s="14px" /><span className="sr"> {NAMES[p.id]}</span></a>
      ) : (
        <span className="act muted">{p.note || 'Private'}</span>
      )}
    </div>
  )
}
const NAMES = { arady: 'Arady', propertyfish: 'PropertyFish', studybuddy: 'StudyBuddy AI', jira: 'Jira AI Planner', gemini: 'Gemini Clone', foodhub: 'FoodHub', codechat: 'Code & Chat App', layout: 'Mini Image Layout Editor', upride: 'Upride UI', sales: 'SalesRobot Assignment', eternity: 'Eternity Assignment', feeble: 'Feeble Assignment', auth: 'Next Authentication', voting: 'Voting App' }

function Work() {
  const [kind, setKind] = useState('All')
  const [all, setAll] = useState(false)
  const count = (k) => (k === 'All' ? projects.length : projects.filter((p) => p.kind === k).length)
  const list = kind === 'All' ? projects : projects.filter((p) => p.kind === kind)
  const shown = kind === 'All' && !all ? list.slice(0, FIRST_ROWS) : list
  return (
    <div className="dark" id="work">
      <section className="wrap">
        <div className="shead">
          <h2 id="work-h">Projects I&apos;ve shipped, <em>client and personal.</em></h2>
          <p>Real estate, healthcare, EdTech and AI products. Some at work, some on my own, all taken from first commit to a running build.</p>
        </div>
        <div className="kinds" role="group">
          {kinds.map((k) => (
            <button key={k} className="kind-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{k} <b>{count(k)}</b></button>
          ))}
        </div>
        <div className="idx">{shown.map((p) => <Row key={p.id} p={p} />)}</div>
        <div className="cwfoot">
          <div className="cwbtns">
            {kind === 'All' && (
              <button className="cwbtn" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer projects' : 'Show more projects'}<Chev up={all} /></button>
            )}
            <a className="cwbtn dl" href={CONFIG.resume} download>Full list in resume <I n="dl" s="16px" /></a>
          </div>
        </div>
      </section>
    </div>
  )
}

function Skills() {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const t = tabs[i]
  const pick = (k) => { setI(k); setFlip(false) }
  return (
    <section id="skills">
      <div className="shead">
        <h2>What I can build, <em>and the tools behind it.</em></h2>
        <p>Pick what you need in plain words. The black panel shows the exact tools and the real projects that prove it.</p>
      </div>
      <div className="skills">
        <div className="slist" role="tablist">
          {tabs.map((x, k) => (
            <button key={x.id} role="tab" id={`tab-${x.id}`} className="si" aria-selected={k === i} aria-controls="skill-panel" onClick={() => pick(k)}>
              <span className="sic2"><I n={x.ic} s="22px" /></span>
              <span><b>{x.title}</b><span>{x.sub}</span></span>
              <I n="right" />
            </button>
          ))}
        </div>
        <div className="spanel" role="tabpanel" id="skill-panel" aria-labelledby={`tab-${t.id}`}>
          <div className={`flip ${flip ? 'on' : ''}`}>
            <div className="face front" inert={flip || undefined}>
              <div className="body">
                <div className="caprow"><span className="cap">{t.cap}</span><button className="flipbtn" onClick={() => setFlip(true)}>Where I used it <I n="right" s="15px" /></button></div>
                <h3>{t.h[0]} <em>{t.h[1]}</em></h3>
                <p className="plain">{t.plain}</p>
                <div className="stk">
                  {t.stack.map(([l, items]) => (
                    <div className="stk-r" key={l}><span className="stk-l">{l}</span><div className="stk-c">{items.map((x) => <span className="stk-i" key={x}>{x}</span>)}</div></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="face back" inert={!flip || undefined}>
              <div className="body">
                <div className="caprow"><span className="cap">{t.cap} · where I used it</span><button className="flipbtn" onClick={() => setFlip(false)}><span className="flip-l">Back</span> Tools &amp; tech</button></div>
                <h3>Shipped in real products, <em>not just a skill list.</em></h3>
                <div className="proofs">
                  {t.proof.map(([n, c, d, tg]) => (
                    <div className="pf" key={n}>
                      <div className="aico" style={{ background: c }}>{n[0]}</div>
                      <div><b>{n}</b><p dangerouslySetInnerHTML={{ __html: d }} /></div>
                      <div className="tg">{tg.map((x) => <span key={x}>{x}</span>)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [sel, setSel] = useState([])
  const toggle = (t) => setSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))
  const body = `Hi Abhiraj,\n\nI'd like to talk about: ${sel.join(', ')}.\n\nMy idea / timeline / budget:\n`
  return (
    <section>
      <div className="shead">
        <h2>Bring the idea. <em>Leave with a product.</em></h2>
        <p>Six ways to work together. Clear scope, clear timeline, and you own all the code.</p>
      </div>
      <div className="svc">
        {svc.map((s) => {
          const on = sel.includes(s.title)
          return (
            <div key={s.title} className={`${s.feat ? 'feat' : ''} ${on ? 'sel' : ''}`}>
              <span className="who">{s.who}</span>
              <h3>{s.title}</h3>
              <p>{s.p}</p>
              <ul>{s.items.map((x) => <li key={x}><I n="check" />{x}</li>)}</ul>
              <div className="price"><b>{s.price}</b><span>{s.unit}</span></div>
              <button className="pick" aria-pressed={on} onClick={() => toggle(s.title)}><I n={on ? 'check' : 'plus'} />{on ? 'Added to our chat' : "Let's talk about this"}</button>
            </div>
          )
        })}
      </div>
      <div className={`pkbar ${sel.length ? 'show' : ''}`} aria-live="polite">
        <div className="pk-l"><b>Let&apos;s talk about</b>
          <div className="pk-c">{sel.map((t) => <button key={t} className="pk-chip" title="Remove" onClick={() => toggle(t)}>{t}<span aria-hidden="true">×</span></button>)}</div>
        </div>
        <div className="pk-a"><a className="btn primary" href={mailto('Project enquiry', body)}><I n="mail" />Send me this</a></div>
      </div>
      <p className="stackline">Built with <em>whatever ships fastest for you</em>: React, Next.js, TypeScript, Node, Go, PostgreSQL, Docker.</p>
    </section>
  )
}

function Journey() {
  return (
    <section>
      <div className="shead">
        <h2>Three years of <em>shipping.</em></h2>
        <p>From a diploma in electronics to full-stack engineering in Dubai.</p>
      </div>
      <ol className="journey">
        {journey.map(([y, h, p]) => (
          <li className="stop" key={y}><div className="pin" /><div className="y">{y}</div><h3>{h}</h3><p>{p}</p></li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const ok = f.name && /\S+@\S+/.test(f.email) && f.subject && f.message.length >= 5
  const submit = (e) => {
    e.preventDefault()
    if (!ok) return
    window.location.href = mailto(f.subject, `${f.message}\n\n${f.name}\n${f.email}`)
  }
  return (
    <section id="contact">
      <div className="shead">
        <h2>Let&apos;s talk. <em>Pick whatever&apos;s easiest.</em></h2>
        <p>Book a call in two clicks, message me, or check my work first on the platforms you already trust.</p>
      </div>
      <div className="book">
        <div>
          <h3>Book a free 20-minute call</h3>
          <div className="meta"><span><I n="clock" />20 min</span><span><I n="video" />Video call</span><span><I n="cal" />Your time zone</span></div>
          <p className="after">What happens when you reach out:</p>
          <ol className="steps">
            {steps.map(([ic, b, d]) => (
              <li key={b}><span className="sic"><I n={ic} /></span><div><b>{b}</b>{d}</div></li>
            ))}
          </ol>
        </div>
        <div className="widget">
          <div className="wh"><span className="av mono-av">{CONFIG.initial}</span><div><b>Send me a message</b><span>I reply within 24 hours</span></div></div>
          <div className="wbody">
            <form className="cf" onSubmit={submit}>
              <div className="cf-row">
                <label>Full name<input required maxLength={100} autoComplete="name" placeholder="Your name" name="name" value={f.name} onChange={set('name')} /></label>
                <label>Email<input type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" name="email" value={f.email} onChange={set('email')} /></label>
              </div>
              <label>Subject<input required maxLength={150} placeholder="What's this about?" name="subject" value={f.subject} onChange={set('subject')} /></label>
              <label>Tell me about your project<textarea name="message" required minLength={5} maxLength={4000} rows={3} placeholder="Your idea, timeline and rough budget help me come prepared." value={f.message} onChange={set('message')} /></label>
              <button className="btn primary cf-send" type="submit" disabled={!ok}>Send message <I n="arr" /></button>
            </form>
            <p className="ct-or"><span>or</span></p>
            <a className="wopt ct-book" href={mailto('Intro call', 'Hi Abhiraj,\n\nI would like to book a 20-minute intro call. A few times that work for me:\n')}>
              <I n="cal" s="22px" />
              <div>Book an intro call<span>20 min video call, tell me a time that suits you</span></div>
              <I n="arr" />
            </a>
          </div>
        </div>
      </div>
      <div className="hrow">
        <a className="hc" href={CONFIG.github} target="_blank" rel="noreferrer"><div className="lg" style={{ background: '#181717' }}><Brand n="github" s={24} /></div><div><b>GitHub</b><span>Code and open-source projects</span></div></a>
        <a className="hc" href={CONFIG.linkedin} target="_blank" rel="noreferrer"><div className="lg" style={{ background: '#0A66C2', color: '#fff', fontWeight: 800, fontSize: 22, fontFamily: 'Arial,sans-serif' }}>in</div><div><b>LinkedIn</b><span>Full-time and contract roles</span></div></a>
        <a className="hc" href={`mailto:${CONFIG.email}`}><div className="lg" style={{ background: '#2b5fd9' }}><Brand n="mail" s={24} /></div><div><b>Email</b><span>Straight to my inbox</span></div></a>
        <a className="hc res" href={CONFIG.resume} download><div className="lg" style={{ background: 'var(--signal-deep)' }}><I n="dl" s="24px" /></div><div><b>Download resume</b><span>PDF · 2 pages · Dec 2026</span></div></a>
      </div>
      <h3 className="fh">More to explore</h3>
      <p className="fsub">Smaller builds and experiments, all live on Vercel. Open one and poke around.</p>
      <div className="cj-block">
        <div className="cj-h"><h4>Featured builds</h4><span>Storefronts, editors and interfaces</span></div>
        <div className="cj-long">
          {explore.long.map((v) => (
            <a key={v.name} className="cj-v" href={v.url} target="_blank" rel="noreferrer">
              <div className="cj-thumb" style={{ backgroundImage: `linear-gradient(135deg,${v.g[0]},${v.g[1]})` }}><span className="cj-play" /></div>
              <b>{v.name}</b><span>{v.desc}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="cj-block">
        <div className="cj-h"><h4>Quick links</h4><span>More live projects, one tap away</span></div>
        <div className="cj-short">
          {explore.short.map((v) => (
            <a key={v.name} className="cj-s" href={v.url} target="_blank" rel="noreferrer" style={{ backgroundImage: `linear-gradient(to top,#000c,#0000 55%),linear-gradient(160deg,${v.g[0]},${v.g[1]})` }}>
              <span className="cj-pf">Live · Web</span><b>{v.name}</b>
            </a>
          ))}
          <a className="cj-s cj-more" href={CONFIG.github} target="_blank" rel="noreferrer">
            <Brand n="github" s={28} c="#121110" /><b>More on GitHub</b><span>@AbhiRaj021 <I n="arr" s="14px" /></span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="ft">
      <div className="ft-card">
        <div className="ft-top">
          <div className="ft-cta">
            <span className="ft-eyebrow">Open for new projects</span>
            <h3>Have a product or platform in mind? Let&apos;s build it.</h3>
            <div className="ft-btns">
              <a className="ft-btn pri" href="#contact">Book an intro call <I n="arr" /></a>
              <a className="ft-btn" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
            </div>
          </div>
          <div className="ft-soc">
            <h5>Find me online</h5>
            <div>
              <a href={CONFIG.github} title="GitHub" target="_blank" rel="noreferrer"><Brand n="github" /></a>
              <a href={CONFIG.linkedin} title="LinkedIn" target="_blank" rel="noreferrer"><Brand n="linkedin" /></a>
              <a href={`mailto:${CONFIG.email}`} title="Email"><Brand n="mail" /></a>
            </div>
          </div>
        </div>
        <div className="ft-mid">
          <div className="ft-grid">
            <nav className="ft-col"><h5>Work</h5><a href="#work">Projects</a><a href="#contact">Book a call</a><a href={CONFIG.resume} download>Resume (PDF)</a></nav>
            <nav className="ft-col"><h5>Profiles</h5><a href={CONFIG.github}>GitHub</a><a href={CONFIG.linkedin}>LinkedIn</a><a href={`mailto:${CONFIG.email}`}>Email</a></nav>
            <div className="ft-col"><h5>Based in</h5><span>{CONFIG.location}</span><span>Replies within 24 hours</span></div>
          </div>
        </div>
        <div className="ft-bot"><span>© 2026 {CONFIG.name} · {CONFIG.employer} · {CONFIG.location}</span><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  )
}

export default function App() {
  const [on, prog] = useChrome()
  useReveal()
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPRITE }} />
      <div className="prog" ref={prog} />
      <a className={`mcta ${on ? 'on' : ''}`} href="#contact" tabIndex={on ? 0 : -1}><span className="dot" />Book a 20-min call</a>
      <div className="wrap">
        <Nav />
        <Hero />
        <With />
        <Apps />
      </div>
      <Work />
      <div className="wrap">
        <Skills />
        <Services />
        <Journey />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

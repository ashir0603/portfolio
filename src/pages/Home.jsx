import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import LaptopIntro from '../components/LaptopIntro'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Resume from './Resume'
import Contact from './Contact'

const TYPING_LINES = [
  { cls: 'cmd', text: 'whoami' },
  { cls: 'out', text: 'Ashir Ali KP — Cybersecurity Researcher' },
  { cls: 'cmd', text: 'cat focus.txt' },
  { cls: 'out', text: 'Security Operations · Penetration Testing · Vulnerability Assessment' },
  { cls: 'cmd', text: 'cat tools.txt | head -4' },
  { cls: 'out', text: 'Nmap · Burp Suite · Metasploit · Wireshark · Splunk · Wazuh' },
  { cls: 'cmd', text: 'status' },
  { cls: 'hl', text: '● open to Security Analyst / Jr. Penetration Tester roles' },
]

function TerminalHero() {
  const [visible, setVisible] = useState(1)

  useEffect(() => {
    if (visible >= TYPING_LINES.length) return
    const timer = setTimeout(() => setVisible((v) => v + 1), visible % 2 === 0 ? 700 : 450)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <div className="terminal hero-terminal">
      <div className="terminal-bar">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <span className="title">ashir@secure-node: ~</span>
      </div>
      <div className="terminal-body">
        {TYPING_LINES.slice(0, visible).map((line, i) => (
          <div key={i} className={line.cls}>
            {line.text}
          </div>
        ))}
        {visible < TYPING_LINES.length && <span className="cursor" />}
        {visible >= TYPING_LINES.length && (
          <div className="cmd">
            <span className="cursor" />
          </div>
        )}
      </div>
    </div>
  )
}

const STATS = [
  { value: 'BSc', label: 'Computer Science' },
  { value: <Counter end={10} suffix="+" />, label: 'security tools' },
  { value: <Counter end={3} />, label: 'practical platforms · CTF / HTB / THM' },
]

export default function Home() {
  return (
    <>
      <LaptopIntro />
      <section className="page fade-in">
      <div className="hero">
        <div>
          <Reveal variant="up" delay={80}>
            <p className="hero-kicker">./init_portfolio.sh — access granted</p>
          </Reveal>
          <Reveal variant="up" delay={200}>
            <h1>Ashir Ali KP</h1>
          </Reveal>
          <Reveal variant="up" delay={320}>
            <p className="tagline">Cybersecurity Researcher</p>
          </Reveal>
          <Reveal variant="up" delay={440}>
            <p className="intro">
              Hands-on experience in vulnerability assessment, web application security,
              network scanning, security monitoring, SIEM, and incident response —
              sharpened through CTFs, Hack The Box, and TryHackMe.
            </p>
          </Reveal>
          <Reveal variant="up" delay={560}>
            <div className="hero-actions">
              <a href="#projects" className="btn">&gt; view_projects</a>
              <a href="#contact" className="btn ghost">$ contact_me</a>
            </div>
            <div className="scroll-hint">scroll</div>
          </Reveal>
        </div>

        <Reveal variant="right" delay={350} threshold={0.1}>
          <TerminalHero />
        </Reveal>
      </div>

      <div className="hero-stats">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} variant="up" delay={i * 150}>
            <div className="stat">
              <div className="num">{stat.value}</div>
              <div className="label">{stat.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
      </section>

      {/* one continuous scroll: every section stacked on the home route */}
      <div className="section-anchor" id="about">
        <About />
      </div>
      <div className="section-anchor" id="skills">
        <Skills />
      </div>
      <div className="section-anchor" id="projects">
        <Projects />
      </div>
      <div className="section-anchor" id="resume">
        <Resume />
      </div>
      <div className="section-anchor" id="contact">
        <Contact />
      </div>

      {/* pointer to the closing bookend below */}
      <div className="closing-hint" aria-hidden="true">
        <span>keep scrolling</span>
        <span className="closing-hint__arrow">▼</span>
      </div>

      {/* closing bookend: screen comes back, lid shuts, camera returns to the
          top-down view of the closed machine */}
      <LaptopIntro variant="outro" />
    </>
  )
}

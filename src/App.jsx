import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Home from './pages/Home'
import BubbleCursor from './components/BubbleCursor'
import './App.css'

// The whole site is one continuous scroll on "/"; nav links are anchors.
const NAV_LINKS = [
  { hash: '#', label: 'home' },
  { hash: '#about', label: 'about' },
  { hash: '#skills', label: 'skills' },
  { hash: '#projects', label: 'projects' },
  { hash: '#resume', label: 'resume' },
  { hash: '#contact', label: 'contact' },
]

const SECTION_IDS = ['about', 'skills', 'projects', 'resume', 'contact']

function Navbar() {
  const [active, setActive] = useState('home')
  // start hidden: the page opens on the closed-laptop intro
  const [hidden, setHidden] = useState(true)

  // highlight the section currently in view + show the bar only when we are
  // "inside the screen" (past the intro, before the closing outro)
  useEffect(() => {
    let frame = null
    const update = () => {
      frame = null
      const y = window.scrollY

      const intro = document.querySelector('.laptop-intro:not(.laptop-intro--outro)')
      const outro = document.querySelector('.laptop-intro--outro')
      let hide = false
      if (intro) {
        // runway end (p = 1); reduced-motion intro is a static 100vh card,
        // so keep at least half a viewport of hiding in that case
        const introEnd =
          intro.offsetTop + Math.max(intro.offsetHeight - window.innerHeight, window.innerHeight * 0.5)
        if (y < introEnd) hide = true
      }
      if (outro) {
        const outroTop = outro.getBoundingClientRect().top + y
        if (y >= outroTop) hide = true
      }
      setHidden(hide)

      const probe = y + 140
      let cur = 'home'
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + y <= probe) cur = id
      }
      setActive(cur)
    }
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className={`navbar${hidden ? ' is-hidden' : ''}`}>
      <a href="#" className="brand">
        <span className="brand-prompt">root@ashir</span>
        <span className="brand-sep">:</span>
        <span className="brand-path">~$</span>
      </a>

      <div className="nav-links">
        {NAV_LINKS.map(({ hash, label }) => (
          <a
            key={label}
            href={hash}
            className={`nav-link${active === label ? ' active' : ''}`}
          >
            <span className="nav-bullet">▸</span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-text">
          built by <span className="footer-name">Ashir Ali KP</span> — © {new Date().getFullYear()}
        </span>
        <div className="footer-links">
          <a href="https://github.com/ashir0603" target="_blank" rel="noreferrer">github</a>
          <a href="https://linkedin.com/in/ashir-ali-kp/" target="_blank" rel="noreferrer">linkedin</a>
          <a href="mailto:ashir0603@gmail.com">email</a>
        </div>
      </div>
      <div className="footer-status">
        <span className="status-dot" /> all systems operational
      </div>
    </footer>
  )
}

/** Route changes: land on the right section (old /about-style URLs redirect
 *  to /#about) or scroll back to the top; plain anchor clicks on "/" are
 *  left to the browser so they animate smoothly. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ block: 'start' })
      })
    } else {
      window.scrollTo(0, 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  return null
}

/** Scroll-driven reading progress bar */
function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const progress = max > 0 ? doc.scrollTop / max : 0
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }
    }

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="scroll-progress" ref={barRef} aria-hidden="true" />
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <ScrollProgress />
      <BubbleCursor />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* legacy section routes redirect into the continuous scroll */}
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/skills" element={<Navigate to="/#skills" replace />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/resume" element={<Navigate to="/#resume" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import './LaptopIntro.css'

const clamp01 = (n) => Math.min(1, Math.max(0, n))
const seg = (p, a, b) => clamp01((p - a) / (b - a))
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// [width-units, legend] — a compact 65%-style layout
const KB_FN = [['esc'], ['F1'], ['F2'], ['F3'], ['F4'], ['F5'], ['F6'], ['F7'], ['F8'], ['F9'], ['F10'], ['F11'], ['F12'], ['del']]
const KB_ROWS = [
  [['`', 1], ['1', 1], ['2', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1], ['7', 1], ['8', 1], ['9', 1], ['0', 1], ['-', 1], ['=', 1], ['⌫', 2]],
  [['tab', 1.5], ['q', 1], ['w', 1], ['e', 1], ['r', 1], ['t', 1], ['y', 1], ['u', 1], ['i', 1], ['o', 1], ['p', 1], ['[', 1], [']', 1], ['\\', 1.5]],
  [['caps', 1.75], ['a', 1], ['s', 1], ['d', 1], ['f', 1], ['g', 1], ['h', 1], ['j', 1], ['k', 1], ['l', 1], [';', 1], ["'", 1], ['enter', 2.25]],
  [['shift', 2.5], ['z', 1], ['x', 1], ['c', 1], ['v', 1], ['b', 1], ['n', 1], ['m', 1], [',', 1], ['.', 1], ['/', 1], ['shift', 2.5]],
  [['ctrl', 1.25], ['fn', 1.25], ['alt', 1.25], ['', 6.75], ['alt', 1.25], ['ctrl', 1.25], ['←', 1], ['↓', 1], ['→', 1]],
]

const BOOT_LINES = [
  'boot sequence initiated...',
  'loading kernel modules ......... OK',
  'starting secure services ....... OK',
  'mounting /dev/portfolio ......... OK',
  'access granted. welcome, researcher_',
]

// outro screen: same terminal style, but the closing screen shows contact
const CONTACT_LINES = [
  'cat contact.txt',
  'email ..... ashir0603@gmail.com',
  'linkedin .. linkedin.com/in/ashir-ali-kp/',
  'github .... github.com/ashir0603',
]

// ---- rounded-corner thickness: quarter-cylinder built from flat tangent
// segments orbiting the face's corner-arc center ------------------------
const ARC_N = 8
function CornerArc({ r, from, to, off, corner, style }) {
  return Array.from({ length: ARC_N }, (_, i) => {
    const a0 = from + ((to - from) * i) / ARC_N
    const a1 = from + ((to - from) * (i + 1)) / ARC_N
    const mid = (a0 + a1) / 2
    const L = 2 * r * Math.sin(((a1 - a0) * Math.PI) / 360)
    // chord midpoint sits at r*cos(d/2) from the corner axis, not r — using
    // r here would push every segment start/end off the circle by the sagitta
    const rMid = r * Math.cos(((a1 - a0) * Math.PI) / 360)
    const zOff = corner === 'lt' || corner === 'rt'
      ? 'calc(var(--lid-t) / -2)'
      : 'calc(var(--base-t) * -1)'
    return (
      <i
        key={i}
        className={`laptop__edge laptop__arc laptop__arc--${corner}`}
        style={{
          width: `${L}px`,
          transform:
            `translate(${off[0]}px, ${off[1]}px) rotateZ(${mid}deg) ` +
            `translate3d(${-L / 2}px, ${-rMid}px, ${zOff}) rotateX(90deg)`,
          ...style,
        }}
      />
    )
  })
}

export default function LaptopIntro({ variant = 'intro' }) {
  const outro = variant === 'outro'
  const wrapRef = useRef(null)
  const screenRef = useRef(null)
  const [p, setP] = useState(0)
  const [cover, setCover] = useState(3)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  // measure scale needed for the screen to fill the viewport
  useEffect(() => {
    const measure = () => {
      const el = screenRef.current
      if (!el) return
      const w = el.offsetWidth || 1
      const h = el.offsetHeight || 1
      setCover(Math.max(window.innerWidth / w, window.innerHeight / h) * 1.04)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // scroll progress through the tall wrapper
  useEffect(() => {
    if (reduced) {
      setP(outro ? 1 : 0.66)
      return undefined
    }
    let frame = null
    const update = () => {
      frame = null
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      setP(total > 0 ? clamp01(-rect.top / total) : 0)
    }
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [reduced, outro])

  // phase math — the outro plays the intro in reverse: the screen comes
  // back online, the camera pulls out of it, the lid closes and the camera
  // swings back up to the top-down view of the closed machine
  const open = outro ? 1 - ease(seg(p, 0.58, 0.86)) : ease(seg(p, 0.04, 0.4)) // lid: open -> closed
  const camIn = outro ? 1 - ease(seg(p, 0.58, 0.9)) : ease(seg(p, 0.04, 0.46)) // camera: front -> top-down
  const lidAngle = -92 + 100 * open // closed flat -> open leaning back 8deg
  const camX = -74 * (1 - camIn) // degrees of camera pitch
  const yaw = -13 * (1 - camIn) // slight 3/4 angle while closed
  const lift = (1 - camIn) * 64 // % — keep the flat slab centered while camera is on top
  const power = outro
    ? ease(seg(p, 0.04, 0.16)) * (1 - ease(seg(p, 0.5, 0.62))) // on as it returns, off before the lid shuts
    : ease(seg(p, 0.46, 0.64)) // screen glow / boot
  const zoom = outro ? 1 - ease(seg(p, 0.08, 0.45)) : ease(seg(p, 0.66, 0.95)) // dive out of / into the screen
  const scale = 1 + (cover - 1) * zoom
  const screenLines = outro ? CONTACT_LINES : BOOT_LINES
  const bootCount = Math.round(power * screenLines.length)
  const nameIn = outro ? 1 : seg(p, 0.6, 0.7)
  const contentOut = outro
    ? ease(seg(p, 0.06, 0.18)) * (1 - ease(seg(p, 0.5, 0.6))) // text returns, then fades as it powers down
    : 1 - seg(p, 0.9, 0.97)
  const sceneOut = outro ? ease(seg(p, 0, 0.07)) : 1 - seg(p, 0.95, 1)
  const hintIn = outro ? seg(p, 0.93, 0.99) : 1 - seg(p, 0.02, 0.08)
  // lid top-band (and its corner arcs) fade out as the camera reaches eye
  // level, where it would otherwise float above the lid as a detached band
  const edgeFade = 1 - ease(seg(camIn, 0.55, 0.95))

  const status = outro
    ? p < 0.1
      ? 'screen online'
      : p < 0.5
        ? 'zooming out...'
        : p < 0.9
          ? 'closing lid...'
          : 'session ended'
    : p < 0.04
      ? 'system idle — scroll to boot'
      : p < 0.46
        ? 'opening lid...'
        : p < 0.66
          ? 'powering on...'
          : 'zooming...'

  return (
    <div
      className={`laptop-intro${outro ? ' laptop-intro--outro' : ''}${reduced ? ' laptop-intro--reduced' : ''}`}
      ref={wrapRef}
    >
      <div className="laptop-sticky">
        <div
          className="laptop-zoom"
          style={{ transform: `scale(${scale})`, opacity: sceneOut }}
        >
          <div className="laptop-scene">
            <div
              className="laptop-camera"
              style={{ transform: `translateY(${-lift}%) rotateX(${camX}deg) rotateY(${yaw}deg)` }}
            >
              <div className="laptop">
                {/* ---- lid ---- */}
                <div className="laptop__lid" style={{ transform: `rotateX(${lidAngle}deg)` }}>
                  <div className="laptop__face laptop__face--front">
                    <div className="laptop__screen" ref={screenRef}>
                      <div className="laptop__glow" style={{ opacity: power }} />
                      <div className="laptop__boot" style={{ opacity: contentOut }}>
                        {screenLines.map((line, i) => (
                          <div key={line} className="laptop__boot-line" style={{ opacity: i < bootCount ? 1 : 0 }}>
                            {line}
                          </div>
                        ))}
                        <div className="laptop__name" style={{ opacity: nameIn }}>
                          {outro ? 'Get In Touch' : 'Ashir Ali KP'}
                          <span>{outro ? 'open to opportunities' : 'Cybersecurity Researcher'}</span>
                        </div>
                      </div>
                      <div className="laptop__shine" />
                    </div>
                    <span className="laptop__cam" />
                  </div>
                  <div className="laptop__face laptop__face--back">
                    <span className="laptop__logo">&gt;_</span>
                  </div>
                  {/* lid top-thickness cap: the front lip while closed, faded
                      out as the camera reaches eye level where it would
                      otherwise float above the lid as a detached band */}
                  <i
                    className="laptop__edge laptop__edge--ltop"
                    style={{ opacity: edgeFade }}
                  />
                  <i className="laptop__edge laptop__edge--lleft" />
                  <i className="laptop__edge laptop__edge--lright" />
                  {/* real corner geometry: quarter-cylinder segments closing
                      the top-left / top-right corners of the slab */}
                  <CornerArc r={22} from={270} to={360} off={[22, 22]} corner="lt" style={{ opacity: edgeFade }} />
                  <CornerArc r={22} from={0} to={90} off={[-22, 22]} corner="rt" style={{ opacity: edgeFade }} />
                </div>

                {/* ---- base ---- */}
                <div className="laptop__base">
                  <div className="laptop__floor" style={{ opacity: 0.5 + 0.5 * camIn }} />
                  <div className="laptop__deck">
                    <span className="laptop__hinge" />
                    <div className="laptop__keys">
                      <div className="kb-row kb-row--fn">
                        {KB_FN.map(([label]) => (
                          <span className="kb-key kb-key--fn" key={label}>
                            {label}
                          </span>
                        ))}
                      </div>
                      {KB_ROWS.map((row, r) => (
                        <div className="kb-row" key={r}>
                          {row.map(([label, u], i) => (
                            <span
                              className={`kb-key${label.length > 1 ? ' kb-key--wide' : ''}${label === '' ? ' kb-key--space' : ''}`}
                              key={`${label}-${i}`}
                              style={{ flexGrow: u }}
                            >
                              {label}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="laptop__trackpad" />
                    <span className="laptop__led" style={{ opacity: power }} />
                  </div>
                  <i className="laptop__edge laptop__edge--bfront" />
                  <i className="laptop__edge laptop__edge--bleft" />
                  <i className="laptop__edge laptop__edge--bright" />
                  {/* real corner geometry: quarter-cylinder segments closing
                      the front-left / front-right corners of the deck */}
                  <CornerArc r={26} from={180} to={270} off={[26, -26]} corner="lf" />
                  <CornerArc r={26} from={90} to={180} off={[-26, -26]} corner="rf" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="laptop-status" style={{ opacity: sceneOut }}>
          <span className="laptop-status__dot" data-on={power > 0.5} />
          {status}
        </div>
        <div className="laptop-hint" style={{ opacity: hintIn }}>
          {outro ? 'session complete' : '▼ scroll'}
        </div>
      </div>
    </div>
  )
}

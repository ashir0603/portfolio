import { useEffect, useRef } from 'react'
import './BubbleCursor.css'

/**
 * Bubble cursor: a small solid dot tracks the pointer instantly while a
 * larger translucent bubble chases it with spring physics (wobble/bobble).
 * Grows over interactive elements, pulses on click. Pure rAF + CSS vars.
 */
export default function BubbleCursor() {
  const dotRef = useRef(null)
  const bubbleRef = useRef(null)

  useEffect(() => {
    // no custom cursor on touch devices or for reduced-motion users
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    const bubble = bubbleRef.current
    if (!dot || !bubble) return

    document.documentElement.classList.add('has-bubble-cursor')

    const mouse = { x: -100, y: -100 }
    // bubble position + velocity (spring)
    const pos = { x: -100, y: -100 }
    const vel = { x: 0, y: 0 }
    let hovering = false
    let raf = 0
    let visible = false

    const INTERACTIVE =
      'a, button, .btn, .nav-link, .chip, input, textarea, .card, [role="button"]'

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        bubble.style.opacity = '1'
        // snap bubble in from the dot so it doesn't fly across the screen
        pos.x = mouse.x
        pos.y = mouse.y
      }
      const hit = e.target instanceof Element && e.target.closest(INTERACTIVE)
      const next = Boolean(hit)
      if (next !== hovering) {
        hovering = next
        bubble.classList.toggle('is-hover', hovering)
        dot.classList.toggle('is-hover', hovering)
      }
    }

    const onDown = () => {
      bubble.classList.remove('is-click')
      // force reflow so the animation restarts
      void bubble.offsetWidth
      bubble.classList.add('is-click')
    }

    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      bubble.style.opacity = '0'
    }

    const tick = () => {
      // spring toward the pointer — low stiffness + damping gives the bobble
      const k = 0.14
      const d = 0.72
      vel.x = (vel.x + (mouse.x - pos.x) * k) * d
      vel.y = (vel.y + (mouse.y - pos.y) * k) * d
      pos.x += vel.x
      pos.y += vel.y

      // wobble: stretch the bubble along its direction of travel
      const speed = Math.hypot(vel.x, vel.y)
      const angle = (Math.atan2(vel.y, vel.x) * 180) / Math.PI
      const stretch = Math.min(speed * 0.045, 0.35)

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`
      bubble.style.transform =
        `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) ` +
        `rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.6})`

      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-bubble-cursor')
    }
  }, [])

  return (
    <>
      <div className="bubble-cursor" ref={bubbleRef} aria-hidden="true" />
      <div className="bubble-dot" ref={dotRef} aria-hidden="true" />
    </>
  )
}

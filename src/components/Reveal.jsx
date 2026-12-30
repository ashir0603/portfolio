import { useEffect, useRef, useState } from 'react'

/**
 * Reveal — scroll-triggered entrance animation.
 *
 * @param {string} variant  'up' | 'down' | 'left' | 'right' | 'scale' | 'wipe'
 * @param {number} delay    stagger delay in ms
 * @param {number} threshold 0..1 — how much must be visible to trigger
 * @param {string} as       element type to render
 */
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  threshold = 0.15,
  as: Tag = 'div',
  className = '',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

import { useEffect, useRef, useState } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True once the element has scrolled into view. */
export function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

/** Fades its content up when it scrolls into view. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, seen] = useInView(0.1)
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'is-seen' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Theme button. */
export function Button({ href, children, variant = 'theme', className = '', ...rest }) {
  return (
    <a className={`btn btn-${variant} btn-md animation ${className}`} href={href} {...rest}>
      {children}
    </a>
  )
}

/** Centred section heading in the theme style. */
export function Heading({ eyebrow, title, text, light = false }) {
  return (
    <div className="row">
      <div className="col-lg-8 offset-lg-2">
        <Reveal className={`site-heading text-center ${light ? 'text-light' : ''}`}>
          <p className="sub-title">{eyebrow}</p>
          <h2 className="title">{title}</h2>
          {text && <p>{text}</p>}
        </Reveal>
      </div>
    </div>
  )
}

/** Number that counts up the first time it is seen. */
export function Counter({ value }) {
  const [ref, seen] = useInView(0.4)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (reducedMotion()) {
      setN(value)
      return
    }
    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1400)
      setN(Math.round(value * (1 - (1 - p) ** 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, value])
  return (
    <span ref={ref} aria-label={`${value}+`}>
      <span aria-hidden="true">{n}+</span>
    </span>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { content } from '../data/content'

// Счётчик, который «докручивается» до значения при появлении на экране.
function Stat({ value, label }) {
  const ref = useRef(null)
  const match = String(value).match(/^(\d+)(.*)$/)
  const [display, setDisplay] = useState(match ? `0${match[2]}` : value)

  useEffect(() => {
    if (!match) return
    const target = parseInt(match[1], 10)
    const suffix = match[2]
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        obs.disconnect()
        const duration = 1200
        const t0 = performance.now()
        const step = (t) => {
          const p = Math.min(1, (t - t0) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setDisplay(Math.round(eased * target) + suffix)
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.6 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">{display}</div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function About() {
  const { about } = content

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about__grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <span className="kicker">{about.kicker}</span>
            <h2 className="section-title">{about.title}</h2>
          </motion.div>

          <motion.div
            className="about__text"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </div>

        <div className="about__stats">
          {about.stats.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  )
}

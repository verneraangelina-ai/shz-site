import { motion } from 'framer-motion'
import { Zap, Smartphone, Sparkles, Send, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react'
import Magnetic from './Magnetic'
import { content } from '../data/content'

const iconMap = {
  fast: Zap,
  mobile: Smartphone,
  design: Sparkles,
  leads: Send,
  stable: ShieldCheck,
  handmade: HeartHandshake,
}

// «Ты уже смотришь на моё портфолио» — сам сайт как доказательство навыка.
export default function Proof() {
  const { proof } = content

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section className="section proof" id="proof">
      <div className="container">
        <div className="proof__head">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <span className="kicker">{proof.kicker}</span>
            <h2 className="section-title">{proof.title}</h2>
          </motion.div>

          <motion.p
            className="proof__text"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {proof.text}
          </motion.p>
        </div>

        <div className="proof__grid">
          {proof.features.map((f, i) => {
            const Icon = iconMap[f.icon] ?? Zap
            return (
              <motion.div
                className="proof__card service"
                key={f.title}
                onMouseMove={onMove}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <div className="service__icon">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="proof__card-title">{f.title}</h3>
                <p className="service__text">{f.text}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="proof__cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          <Magnetic>
            <a href="#contact" className="btn btn--accent">
              {proof.ctaLabel}
              <ArrowRight size={18} />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  )
}

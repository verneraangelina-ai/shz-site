import { motion } from 'framer-motion'
import { MonitorSmartphone, ShieldCheck, Sparkles, LifeBuoy, Zap } from 'lucide-react'
import { content } from '../data/content'

const iconMap = {
  monitor: MonitorSmartphone,
  shield: ShieldCheck,
  design: Sparkles,
  support: LifeBuoy,
  zap: Zap,
}

export default function Services() {
  const { services } = content

  // Спотлайт-подсветка следует за курсором внутри карточки
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section className="section" id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="kicker">{services.kicker}</span>
          <h2 className="section-title">{services.title}</h2>
        </motion.div>

        <div className="services__grid">
          {services.items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Zap
            return (
              <motion.div
                className="service"
                key={item.title}
                onMouseMove={onMove}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="service__icon">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="service__title">{item.title}</h3>
                <p className="service__text">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

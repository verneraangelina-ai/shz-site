import { motion } from 'framer-motion'
import { content } from '../data/content'

// Секция «как рождается твой сайт» — шаги работы (подчёркивает и QA-навык).
export default function Process() {
  const { process } = content

  return (
    <section className="section" id="process" style={{ background: 'var(--bg-soft)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="kicker">{process.kicker}</span>
          <h2 className="section-title">{process.title}</h2>
        </motion.div>

        <div className="process__list">
          {process.steps.map((step, i) => (
            <motion.div
              className="process__item"
              key={step.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="process__name">{step.name}</h3>
                <p className="process__text">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

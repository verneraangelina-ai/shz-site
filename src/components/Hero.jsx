import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ParticleField from './ParticleField'
import SitePreview from './SitePreview'
import Magnetic from './Magnetic'
import { content } from '../data/content'

export default function Hero() {
  const { hero, tags } = content

  return (
    <section className="hero" id="top">
      {/* Интерактивная сеть частиц (следует за курсором) */}
      <ParticleField className="hero__particles" />

      <div className="container">
        <div className="hero__grid">
          {/* Левая часть */}
          <div>
            <motion.span
              className="hero__badge"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="hero__badge-dot" />
              {hero.badge}
            </motion.span>

            <motion.span
              className="kicker"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              {hero.eyebrow}
            </motion.span>

            <h1 className="hero__title" style={{ marginTop: 18 }}>
              {hero.titleLines.map((line, i) => (
                <span className="hero__line" key={i}>
                  <motion.span
                    className={`hero__line-inner ${i === hero.titleLines.length - 1 ? 'gradient-text' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.12, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="hero__lead"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              {hero.lead}
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6 }}
            >
              <Magnetic>
                <a href="#contact" className="btn btn--accent">
                  {hero.ctaLabel}
                  <ArrowRight size={18} />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#proof" className="btn btn--ghost">
                  Почему я
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Правая часть — понятный макет сайта */}
          <motion.div
            className="hero__code"
            initial={{ opacity: 0, y: 40, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
          >
            <SitePreview />
          </motion.div>
        </div>

        {/* Полоса тегов-навыков */}
        <div className="tagbar" id="skills">
          {tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

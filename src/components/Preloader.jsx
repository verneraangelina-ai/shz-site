import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { content } from '../data/content'

// Полноэкранный прелоадер со счётчиком 0 → 100, затем «занавес» уезжает вверх.
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1500
    const t0 = performance.now()
    let raf

    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      // плавное замедление к концу
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(step)
      else setTimeout(onDone, 450)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className="preloader__label">{content.name} — собираю сайт</span>
      <span className="preloader__count">{count}</span>
      <motion.div className="preloader__bar" animate={{ width: `${count}%` }} transition={{ ease: 'linear' }} />
    </motion.div>
  )
}

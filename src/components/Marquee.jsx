import { content } from '../data/content'

// Бесконечная бегущая строка (кинетическая типографика).
export default function Marquee() {
  const items = content.marquee
  // Дублируем набор — трек сдвигается на -50%, шов незаметен.
  const row = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((word, i) => (
          <span key={i} className={`marquee__item ${i % 2 ? 'marquee__item--outline' : ''}`}>
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

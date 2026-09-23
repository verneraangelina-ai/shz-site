import { content } from '../data/content'

// Фирменный знак сайта: ромб с двойным контуром и монограммой + название бренда.
// Цвета и шрифт — в стиле сайта (тёплый градиент, Archivo).
export default function Logo({ withWord = true, className = '' }) {
  const brand = content.brand // 'SHZ'
  const mono = brand.charAt(0) // 'S'

  return (
    <span className={`logo ${className}`.trim()}>
      <svg className="logo__mark" viewBox="0 0 120 120" role="img" aria-label={brand}>
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb15a" />
            <stop offset="0.55" stopColor="#ff5a34" />
            <stop offset="1" stopColor="#ff2e63" />
          </linearGradient>
        </defs>

        {/* Внешний ромб */}
        <polygon
          points="60,4 116,60 60,116 4,60"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Внутренний ромб — двойной контур */}
        <polygon
          points="60,15 105,60 60,105 15,60"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="1.6"
          opacity="0.85"
        />
        {/* Монограмма */}
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fill="url(#logoGrad)"
          style={{ font: '900 50px "Archivo", sans-serif' }}
        >
          {mono}
        </text>
      </svg>

      {withWord && <span className="logo__word">{brand}</span>}
    </span>
  )
}

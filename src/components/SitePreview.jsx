import { ShoppingBag, Users, Star } from 'lucide-react'

// Понятный макет сайта в окне браузера — вместо технического окна с кодом.
// Любому человеку сразу ясно: «она делает сайты».
export default function SitePreview() {
  return (
    <div className="site-preview">
      {/* Верхняя панель браузера */}
      <div className="site-preview__bar">
        <span className="code__dot code__dot--r" />
        <span className="code__dot code__dot--y" />
        <span className="code__dot code__dot--g" />
        <span className="site-preview__url">ваш-сайт.ру</span>
      </div>

      {/* «Экран» с мини-сайтом */}
      <div className="site-preview__screen">
        <div className="sp-nav">
          <span className="sp-logo" />
          <span className="sp-menu">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="sp-hero">
          <div className="sp-title">
            Ваш бизнес — <span>онлайн</span>
          </div>
          <div className="sp-sub">Понятный сайт, который приводит клиентов</div>
          <a href="#contact" className="sp-btn">
            Оставить заявку
          </a>
        </div>

        <div className="sp-cards">
          <div className="sp-card">
            <span className="sp-card__ico">
              <ShoppingBag size={16} />
            </span>
            <i />
            <i />
          </div>
          <div className="sp-card">
            <span className="sp-card__ico">
              <Users size={16} />
            </span>
            <i />
            <i />
          </div>
          <div className="sp-card">
            <span className="sp-card__ico">
              <Star size={16} />
            </span>
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  )
}

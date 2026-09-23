import { useEffect, useState } from 'react'
import { Github, Youtube, Twitter, Instagram, Linkedin, Send, Menu } from 'lucide-react'
import Logo from './Logo'
import { content } from '../data/content'

// Сопоставление имени иконки из content.js с компонентом Lucide
const iconMap = {
  github: Github,
  youtube: Youtube,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  send: Send,
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__logo" aria-label="Анжелика — наверх">
          <Logo />
        </a>

        <nav className="navbar__nav">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__socials">
          {content.socials.map((s) => {
            const Icon = iconMap[s.icon] ?? Github
            return (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                <Icon size={19} strokeWidth={1.8} />
              </a>
            )
          })}
        </div>

        <button className="navbar__burger" aria-label="Меню">
          <Menu size={24} />
        </button>
      </div>
    </header>
  )
}

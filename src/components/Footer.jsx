import { Github, Youtube, Twitter, Instagram, Linkedin, Send } from 'lucide-react'
import Logo from './Logo'
import { content } from '../data/content'

const iconMap = {
  github: Github,
  youtube: Youtube,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  send: Send,
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />
        <span className="footer__copy">
          © {year} {content.brand} · Автор — {content.name}. Сделано с любовью.
        </span>
        <div className="footer__socials">
          {content.socials.map((s) => {
            const Icon = iconMap[s.icon] ?? Github
            return (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                <Icon size={19} strokeWidth={1.8} />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}

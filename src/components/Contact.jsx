import { Mail } from 'lucide-react'
import Reveal from './Reveal'
import ContactForm from './ContactForm'
import { content } from '../data/content'

export default function Contact() {
  const { contact, email } = content

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="contact__inner">
          <span className="kicker">{contact.kicker}</span>
          <h2 className="contact__title">{contact.title}</h2>
          <p className="contact__text">{contact.text}</p>

          <ContactForm />

          <a href={`mailto:${email}`} className="contact__email">
            <Mail size={15} />
            Или напишите на {email}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Send, Loader2, Check, AlertCircle } from 'lucide-react'

const initial = { name: '', contact: '', message: '' }

// По умолчанию — тот же адрес, что и сайт (единый сервер).
// Можно переопределить через переменную окружения VITE_API_URL при сборке.
const API_BASE = import.meta.env.VITE_API_URL || ''

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    setError('')

    try {
      const res = await fetch(`${API_BASE}/api/lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.detail || 'Не удалось отправить заявку')
      }

      setStatus('success')
      setForm(initial)
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  // Экран благодарности после успешной отправки
  if (status === 'success') {
    return (
      <div className="form form--done">
        <div className="form__done-icon">
          <Check size={28} />
        </div>
        <h3 className="form__done-title">Заявка отправлена!</h3>
        <p className="form__done-text">Спасибо! Скоро свяжусь с вами.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
          Отправить ещё одну
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <input
          className="form__input"
          name="name"
          placeholder="Как вас зовут?"
          value={form.name}
          onChange={onChange}
          required
          maxLength={100}
        />
        <input
          className="form__input"
          name="contact"
          placeholder="Телефон, почта или телеграм"
          value={form.contact}
          onChange={onChange}
          required
          maxLength={200}
        />
      </div>

      <textarea
        className="form__input form__textarea"
        name="message"
        placeholder="Расскажите, какой сайт нужен (необязательно)"
        value={form.message}
        onChange={onChange}
        rows={4}
        maxLength={2000}
      />

      {status === 'error' && (
        <p className="form__error">
          <AlertCircle size={16} />
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--accent form__submit" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <>
            <Loader2 size={18} className="spin" />
            Отправляю…
          </>
        ) : (
          <>
            <Send size={18} />
            Отправить заявку
          </>
        )}
      </button>
    </form>
  )
}

import { useEffect, useRef } from 'react'

// Интерактивная сеть частиц на <canvas> — «порядок и хаос».
// Серо-белые точки на тёмном фоне соединяются линиями; рядом с курсором
// линии подсвечиваются тёплым акцентом, а под курсором — мягкое свечение.
export default function ParticleField({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const CONFIG = {
      density: 0.00008, // частиц на пиксель²
      maxParticles: 130,
      linkDist: 132, // дистанция связи между точками
      mouseDist: 200, // радиус влияния курсора
    }

    let width = 0
    let height = 0
    let particles = []
    const mouse = { x: -9999, y: -9999, active: false }

    const initParticles = () => {
      const count = Math.min(CONFIG.maxParticles, Math.floor(width * height * CONFIG.density))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.6,
      }))
    }

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initParticles()
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = e.clientY - rect.top >= 0 && e.clientY - rect.top <= height
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Мягкое тёплое свечение под курсором (кивок на «красный флюид»)
      if (mouse.active) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240)
        glow.addColorStop(0, 'rgba(255, 96, 64, 0.10)')
        glow.addColorStop(1, 'rgba(255, 96, 64, 0)')
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, width, height)
      }

      // Движение точек
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        // Лёгкое отталкивание от курсора
        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < CONFIG.mouseDist && d > 0.001) {
            const f = (CONFIG.mouseDist - d) / CONFIG.mouseDist
            p.x += (dx / d) * f * 0.9
            p.y += (dy / d) * f * 0.9
          }
        }
      }

      // Связи между точками
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < CONFIG.linkDist) {
            const o = (1 - d / CONFIG.linkDist) * 0.45
            ctx.strokeStyle = `rgba(190, 192, 205, ${o})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Связь с курсором — тёплым акцентом
        if (mouse.active) {
          const dx = a.x - mouse.x
          const dy = a.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < CONFIG.mouseDist) {
            const o = (1 - d / CONFIG.mouseDist) * 0.6
            ctx.strokeStyle = `rgba(255, 108, 74, ${o})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      // Сами точки
      ctx.fillStyle = 'rgba(214, 216, 226, 0.9)'
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let raf
    const tick = () => {
      draw()
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    parent.addEventListener('mouseleave', () => {
      mouse.active = false
    })

    if (reduce) {
      draw() // статичный кадр без анимации
    } else {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

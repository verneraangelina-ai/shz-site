import { useEffect, useRef } from 'react'

// Кастомный курсор: точка следует мгновенно, кольцо — с инерцией.
// На интерактивных элементах кольцо увеличивается.
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Только для мыши (не для тач-экранов)
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    document.body.classList.add('has-cursor')

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my

    const place = (el, x, y) => {
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      place(dot, mx, my)
    }

    const onOver = (e) => {
      if (e.target.closest('a, button, input, textarea, .tag, .project, [data-cursor]')) {
        ring.classList.add('is-active')
      }
    }
    const onOut = (e) => {
      if (e.target.closest('a, button, input, textarea, .tag, .project, [data-cursor]')) {
        ring.classList.remove('is-active')
      }
    }

    let raf
    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      place(ring, rx, ry)
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    raf = requestAnimationFrame(loop)

    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

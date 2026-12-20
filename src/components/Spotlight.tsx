import { useEffect, useRef } from 'react'

export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight * 0.35
    let curX = targetX
    let curY = targetY
    let raf = 0
    let running = false
    const ease = 0.06 // lower = slower, lazier trailing follow

    const tick = () => {
      curX += (targetX - curX) * ease
      curY += (targetY - curY) * ease
      el.style.setProperty('--sx', `${curX.toFixed(1)}px`)
      el.style.setProperty('--sy', `${curY.toFixed(1)}px`)
      if (Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        raf = requestAnimationFrame(tick)
      } else {
        curX = targetX
        curY = targetY
        el.style.setProperty('--sx', `${curX}px`)
        el.style.setProperty('--sy', `${curY}px`)
        running = false
      }
    }

    const start = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      el.style.opacity = '1'
      start()
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 opacity-0 transition-opacity duration-700"
      style={{
        background:
          'radial-gradient(550px circle at var(--sx, 50%) var(--sy, 35%), rgba(217,164,65,0.07), rgba(233,231,226,0.03) 45%, transparent 70%)',
      }}
    />
  )
}
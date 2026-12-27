'use client'

import { useEffect, useRef } from 'react'
import { ArrowDown, HardDrive, Radio, Cloud, ChartNoAxesCombined } from 'lucide-react'
import styles from './ReadingTrail.module.css'

function LevelSensor() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <path d="M12 2v5M2 14q2-2 4 0t3 0m6 0q2-2 4 0t3 0M2 20q2-2 5 0t5 0 5 0 5 0" />
      <rect x="9" y="7" width="6" height="10" rx="2" />
    </svg>
  )
}

const stages = [LevelSensor, HardDrive, Radio, Cloud, ChartNoAxesCombined]
const clamp = value => Math.min(1, Math.max(0, value))

export default function ReadingTrail() {
  const rail = useRef(null)

  useEffect(() => {
    const track = rail.current
    const nodes = track.querySelectorAll('[data-stage]')
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function update() {
      frame = 0
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range <= 0 ? 1 : clamp(window.scrollY / Math.max(1, range - 1))
      const position = progress * (nodes.length - 1)
      const current = Math.min(Math.floor(position), nodes.length - 2)
      const phase = position - current
      // Draw the connection ahead of the reading, then fade it into the next device.
      const draw = clamp(phase / 0.38)
      const travel = clamp((phase - 0.04) / 0.62)
      const reveal = clamp((phase - 0.36) / 0.12)
      const glow = clamp(travel / 0.08) * clamp((1 - travel) / 0.08)
      const lift = clamp((phase - 0.7) / 0.3)
      const fade = clamp((lift - 0.1) / 0.65)

      nodes.forEach((node, index) => {
        const offset = index - current
        node.style.opacity = offset === 0 ? 1 - fade : offset === 1 ? reveal : 0
        node.style.top = ((offset - lift) * 100) + '%'
      })
      track.style.setProperty('--length', draw)
      track.style.setProperty('--start', (-lift * 100) + '%')
      track.style.setProperty('--wire', 1 - fade)
      track.style.setProperty('--travel', (travel * 100) + '%')
      track.style.setProperty('--glow', glow)
      track.style.setProperty('--arrow-offset', (lift > 0 ? (1 - lift) * 100 : 0) + '%')
      track.style.setProperty('--arrow', clamp(1 - phase / 0.08) + (current < nodes.length - 2 ? lift : 0))
    }

    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    preference.addEventListener('change', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      preference.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <div ref={rail} className={styles.rail} aria-hidden="true">
      <div className={styles.connection}>
        <div className={styles.wire} />
        <span className={styles.packet} />
      </div>
      {stages.map((Icon, index) => (
        <span key={index} className={styles.node} data-stage={index}>
          <Icon />
        </span>
      ))}
      <span className={styles.arrow}><ArrowDown /></span>
    </div>
  )
}

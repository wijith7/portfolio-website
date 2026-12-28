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
      // Each device retains its own completed segment as the reading moves on.
      nodes.forEach((node, index) => {
        const phase = clamp(position - index)
        const travel = clamp((phase - 0.06) / 0.88)
        const reveal = index === 0 ? 1 : clamp((position - index + 0.27) / 0.16)
        node.style.setProperty('--visible', reveal)
        if (index === nodes.length - 1) return
        node.style.setProperty('--length', clamp(phase / 0.76))
        node.style.setProperty('--travel', (travel * 100) + '%')
        node.style.setProperty('--glow', clamp(travel / 0.08) * clamp((1 - travel) / 0.08))
        node.style.setProperty('--arrow', reveal * clamp(1 - phase / 0.09))
      })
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
      {stages.map((Icon, index) => (
        <div key={index} data-stage={index} className={styles.step}>
          <span className={styles.node}><Icon /></span>
          {index < stages.length - 1 && <>
            <div className={styles.connection}>
              <div className={styles.wire} />
              <span className={styles.packet} />
            </div>
            <span className={styles.arrow}><ArrowDown /></span>
          </>}
        </div>
      ))}
    </div>
  )
}

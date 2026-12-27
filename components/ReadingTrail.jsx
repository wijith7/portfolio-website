'use client'

import { useEffect, useRef } from 'react'
import { Waves, HardDrive, Radio, Cloud, ChartNoAxesCombined, ArrowDown } from 'lucide-react'
import styles from './ReadingTrail.module.css'

const stages = [
  ['Sensor', Waves],
  ['Logger', HardDrive],
  ['Signal', Radio],
  ['Cloud', Cloud],
  ['Trend', ChartNoAxesCombined]
]

const clamp = value => Math.max(0, Math.min(1, value))

export default function ReadingTrail() {
  const rail = useRef(null)

  useEffect(() => {
    const track = rail.current
    const scene = document.getElementById('reading-result')
    const stops = track.querySelectorAll('[data-stop]')
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let lastStop = -1

    function update() {
      frame = 0
      const height = window.innerHeight
      const range = Math.max(1, document.documentElement.scrollHeight - height)
      const progress = window.scrollY >= range - 1 ? 1 : clamp(window.scrollY / range)
      const active = Math.floor(progress * (stops.length - 1) + 0.0001)
      // Fill the plot as it enters the viewport, including on short screens.
      const top = scene.getBoundingClientRect().top
      const reveal = Math.max(clamp((height - top) / Math.min(300, height * 0.7)), clamp((progress - 0.99) * 100))
      track.style.setProperty('--travel', progress)
      scene.style.setProperty('--remaining', 1 - reveal)
      if (lastStop !== active) {
        stops.forEach((stop, index) => {
          stop.dataset.state = index === active ? 'current' : index < active ? 'past' : 'next'
        })
        lastStop = active
      }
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
    <>
      <p className={styles.invitation}>
        <ArrowDown size={14} aria-hidden="true" /> Scroll to follow a water level reading
      </p>
      <div className={styles.rail} ref={rail} aria-hidden="true">
        <div className={styles.fill} />
        <div className={styles.pulse} />
        {stages.map(([name, Icon], i) => (
          <div key={name} className={styles.stop} data-stop="" data-state={i ? 'next' : 'current'}
            style={{ top: (100 * i / (stages.length - 1)) + '%' }}>
            <Icon size={16} strokeWidth={1.7} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export function ReadingResult() {
  return (
    <figure className={styles.result} id="reading-result">
      <svg viewBox="0 0 440 116" fill="none" stroke="currentColor" strokeWidth="1.7"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* Reservoir, embankment and a submerged level sensor */}
        <path d="M6 55 41 23 57 38 75 17 110 55M87 35l12-8 34 28" opacity=".22" />
        <path d="M6 57H117L99 100H6Z" fill="currentColor" fillOpacity=".07" stroke="none" />
        <path d="M6 57H117M15 68h23m39 1h21M26 86h18m35 1h15" opacity=".55" />
        <path d="M98 100l22-51h14l19 51M6 100h158M129 58l12 34" />
        <path d="M61 77V41H126V31" />
        <rect x="57" y="77" width="8" height="13" rx="3" fill="currentColor" />
        <rect x="119" y="17" width="14" height="14" rx="2" />
        <path d="M126 17V9m6 1q4 3 0 6m5-10q8 7 0 14" />
        {/* Cloud link and engineering plot */}
        <path d="M150 24h14q8 0 8 8v19q0 8 8 8h18m53 0h40" strokeDasharray="2 5" opacity=".65" />
        <path d="M211 69a11 11 0 0 1-1-22 16 16 0 0 1 31 3 10 10 0 0 1-1 19Z" />
        <rect x="292" y="17" width="142" height="83" rx="9" />
        <path d="M305 36h116M305 58h116M305 81h116M334 29v59m29-59v59m29-59v59" opacity=".16" />
        <path className={styles.plot} pathLength="1" strokeWidth="2.6"
          d="M305 77l12-5 12 2 14-12 10 3 16-24 12 7 13-11 12 8 14-4" />
        <circle className={styles.point} cx="420" cy="41" r="4" fill="currentColor" />
      </svg>
      <figcaption>
        <h2 className="font-Ovo text-3xl sm:text-4xl">From one reading to a trend</h2>
        <p>A sensor measures the water level. A logger records it and sends it to the cloud. Plotted alongside earlier readings, it helps an engineer see how quickly the water is rising.</p>
      </figcaption>
    </figure>
  )
}

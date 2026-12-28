import { toolGroups, coursework } from '@/assets/profileTools'
import React, { useEffect, useId, useRef, useState } from 'react'
import { toolNotes } from '@/assets/toolNotes'
import Image from 'next/image'
import { assets, infoList } from '@/assets/assets'
import { motion } from "framer-motion"

import {
  Cable, Camera, ChartLine, Database, FileChartColumn, HardDrive,
  Network, Radio, Settings2, SquareFunction, Terminal, Workflow
} from 'lucide-react'

const logos = {
  'Azure Data Factory': assets.azure,
  'Azure SQL': '/tools/azuresqldatabase.svg',
  'Power BI': '/tools/powerbi.svg',
  Jupyter: assets.jupyter,
  Excel: assets.excel,
  'OpenAI API': '/tools/openai.svg',
  'Vercel AI SDK': '/tools/vercel.svg',
  'Next.js': '/tools/nextjs.svg',
  Python: '/tools/python.svg',
  Java: '/tools/java.svg',
  JavaScript: '/tools/javascript.svg',
  'C++': '/tools/cplusplus.svg',
  R: '/tools/r.svg',
  HTML: '/tools/html5.svg',
  CSS: '/tools/css3.svg',
  'VS Code': assets.vscode,
  'IntelliJ IDEA': assets.intellij,
  Git: assets.git,
  Jenkins: assets.jenkins,
  'Node.js': assets.node,
  Firebase: assets.firebase,
  MongoDB: assets.mongodb,
  MySQL: assets.mysql
}

const symbols = {
  'Event Hubs': Radio,
  'Azure Functions': SquareFunction,
  'API Management': Network,
  'Logic Apps': Workflow,
  'Report Builder': FileChartColumn,
  'PI Vision': ChartLine,
  'Campbell Scientific data loggers': HardDrive,
  LoggerNet: Cable,
  'Device Configuration Utility': Settings2,
  'network cameras': Camera,
  SQL: Database,
  Shell: Terminal
}

function Tool({ name, active, setActive }) {
  const logo = logos[name]
  const SymbolIcon = symbols[name]
  const id = useId()
  const item = useRef(null)
  const tip = useRef(null)
  const open = active === name

  function show() {
    const box = item.current.getBoundingClientRect()
    const bubble = tip.current
    const width = bubble.offsetWidth
    const left = Math.max(12, Math.min(box.left + (box.width - width) / 2, window.innerWidth - width - 12))
    bubble.style.left = (left - box.left) + 'px'
    // Keep the bubble below the fixed navigation when the row is near the top.
    const above = box.top > bubble.offsetHeight + 96
    bubble.style.top = above ? 'auto' : '100%'
    bubble.style.bottom = above ? '100%' : 'auto'
    setActive(name)
  }

  return (
    <li ref={item} className="relative min-w-0 leading-5 text-zinc-700 dark:text-zinc-200"
      onPointerEnter={event => { if (event.pointerType === 'mouse') show() }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setActive(null) }}>
      <button type="button" aria-describedby={id}
        className="flex min-h-10 items-center gap-2 rounded-lg text-left hover:text-violet-800 dark:hover:text-violet-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
        onFocus={event => { if (event.target.matches(':focus-visible')) show() }}
        onBlur={() => setActive(value => value === name ? null : value)}
        onClick={event => {
          if (open && event.nativeEvent.pointerType === 'touch') setActive(null)
          else show()
        }}>
        {logo ? (
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white ring-1 ring-zinc-500/10">
            <Image src={logo} alt="" width={22} height={22} className="size-[22px] object-contain" />
          </span>
        ) : SymbolIcon ? (
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-zinc-100 dark:bg-white/10">
            <SymbolIcon aria-hidden="true" size={18} strokeWidth={1.6} />
          </span>
        ) : null}
        {name}
      </button>
      <span ref={tip} role="tooltip" id={id}
        className={'absolute z-30 block w-[min(17rem,calc(100vw-24px))] py-2 text-left ' + (open ? 'visible' : 'invisible pointer-events-none')}>
        <span className="block rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-700 shadow-lg dark:border-white/20 dark:bg-zinc-900 dark:text-zinc-100">
          {toolNotes[name]}
        </span>
      </span>
    </li>
  )
}

const About = ({ isDarkMode }) => {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!active) return
    const dismiss = () => setActive(null)
    const escape = event => { if (event.key === 'Escape') dismiss() }
    const outside = event => { if (!event.target.closest('#tools li')) dismiss() }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', dismiss)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', dismiss)
    }
  }, [active])

  return (
    <motion.div id='about' className='w-full px-6 sm:px-[8%] py-10 scroll-mt-20'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Section Titles */}
      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='text-center mb-2 text-base sm:text-lg font-Ovo'
      >
        Introduction
      </motion.h4>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='text-center text-3xl sm:text-5xl font-Ovo'
      >
        About me
      </motion.h2>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className='flex w-full flex-col lg:flex-row items-start gap-10 lg:gap-20 my-12'
      >
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className='flex justify-center w-48 sm:w-64 lg:w-80 mx-auto rounded-3xl'
        >
          <Image src={assets.user_image} alt='Wijith Pathiranage' className='w-full rounded-3xl' />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className='flex-1 text-center sm:text-left'
        >
          <p className='mb-4 max-w-full text-sm sm:text-base leading-relaxed font-Ovo text-left'>
            I work with the equipment that records data and the software that makes it useful. When a reading goes missing, I can follow its path from a field logger through the network to a cloud pipeline and an engineering report.
          </p>
          <p className="mb-8 font-Ovo leading-relaxed">
            Social media marketing taught me to start with the audience. I use the same approach in consulting and <a href="#design" className="underline underline-offset-4">UI/UX design</a>. When engineers review a dashboard, they need to see where readings are missing as easily as they can see a change in the trend.
          </p>

          {/* Information Cards */}
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-full'
          >
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.li
                className='rounded-2xl border border-zinc-500/20 p-5'
                key={index}
              >
                <Image src={isDarkMode ? iconDark : icon} alt={title} className='w-7 mt-3 mx-auto sm:mx-0' />
                <h3 className='my-4 font-semibold text-gray-700 dark:text-white text-center sm:text-left'>{title}</h3>
                <p className='text-gray-600 text-sm dark:text-white/80 text-center sm:text-left'>{description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>

      <section id="tools" className="mx-auto max-w-5xl scroll-mt-24 text-left" aria-labelledby="tools-title">
        <h3 id="tools-title" className="font-Ovo text-3xl">Tools I use</h3>
        <dl className="mt-4 divide-y divide-zinc-500/20 text-sm">
          {toolGroups.map(([group, tools]) => (
            <div key={group} className="grid gap-3 py-4 md:grid-cols-[10rem_minmax(0,1fr)]">
              <dt className="font-medium md:pt-1">{group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-5 gap-y-3">
                  {tools.split(', ').map(name => <Tool key={name} name={name} active={active} setActive={setActive} />)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 rounded-2xl bg-violet-50 p-5 text-sm leading-relaxed dark:bg-violet-400/10">
          <h4 className="mb-1 font-medium text-violet-900 dark:text-violet-200">GIS &amp; cybersecurity · Postgraduate study</h4>
          <p>{coursework}</p>
        </div>
      </section>
    </motion.div>
  )
}

export default About

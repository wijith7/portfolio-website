import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Header = () => {
  return (
    <div
      id='top'
      className='w-11/12 max-w-5xl text-center mx-auto min-h-[82vh] flex flex-col items-center justify-center gap-2 pt-24'
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
      >
        <Image
          src={assets.profile_img}
          alt='Wijith Pathiranage'
          className='rounded-full w-32 shadow-lg'
          priority
        />
      </motion.div>

      <motion.p
        initial={{ y: -10, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className='mt-4 text-sm sm:text-base uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300 font-semibold'
      >
        Software • Data • Cloud • Digital Engineering
      </motion.p>

      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className='text-4xl sm:text-6xl lg:text-[72px] leading-tight font-Ovo'
      >
        Connecting field systems, cloud platforms and data to real-world engineering decisions.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className='max-w-3xl mx-auto mt-3 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-white/80'
      >
        I&apos;m Wijith Pathiranage, a Software and Data Engineer based in Australia. My work spans
        real-time monitoring, telemetry, cloud data platforms, automation, analytics and the physical
        instrumentation that sits behind the data.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.75 }}
        className='max-w-3xl mx-auto text-sm sm:text-base leading-relaxed text-gray-600 dark:text-white/70'
      >
        My career has taken me from software engineering and application development to postgraduate
        data science, university teaching and engineering consulting — with an increasing focus on the
        complete journey from sensor to decision.
      </motion.p>

      <div className='flex flex-col sm:flex-row items-center gap-4 mt-7'>
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          href="#journey"
          className='px-8 py-3 border border-black dark:border-white rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center gap-2'
        >
          Explore my journey
          <Image src={assets.right_arrow_white} alt='' className='w-4 dark:invert' />
        </motion.a>

        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          href="#work"
          className='px-8 py-3 border rounded-full border-gray-500 flex items-center gap-2 bg-white dark:bg-transparent cursor-pointer hover:bg-gray-50 dark:hover:bg-white/10 transition-colors'
        >
          Engineering notes
        </motion.a>

        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          href="/resume"
          className='px-8 py-3 border rounded-full border-gray-500 flex items-center gap-2 bg-white dark:bg-transparent cursor-pointer hover:bg-gray-50 dark:hover:bg-white/10 transition-colors'
        >
          Resume
          <Image src={assets.download_icon} alt='' className='w-4' />
        </motion.a>
      </div>
    </div>
  )
}

export default Header

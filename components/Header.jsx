import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion, AnimatePresence } from "motion/react"
import { spring } from 'motion'

const Header = () => {

  return (
    <div id='top' className=' w-11/12 max-w-3xl text-center mx-auto h-auto flex flex-col items-center justify-center gap-1 pt-20'>
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
      >
        <Image src={assets.profile_img} alt='' className='rounded-full w-32 ' />
      </motion.div>

      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo'>
        Hi I&apos;m Wijith Pathiranage <Image src={assets.hand_icon} alt=''
          className='w-6' />
      </motion.h3>

      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}

        className='text-3xl sm:text-6xl lg:text-[66px] font-Ovo'>
        Data &amp; Software Engineer
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}

        className='max-w-2xl mx-auto font-Ovo'>
        Connecting field instrumentation, cloud platforms and software to support better engineering decisions. Based in Adelaide, Australia, working across water, renewable energy, mining and environmental monitoring.
      </motion.p>
      <div className='flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-gray-600 dark:text-white/80 mt-4'>
        <a href='#impact' className='underline underline-offset-4'>Digital engineering</a>
        <a href='#publications' className='underline underline-offset-4'>ANCOLD 2026 co-author</a>
        <a href='#achievements' className='underline underline-offset-4'>Chancellor&apos;s Commendation</a>
      </div>

      <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
        <motion.a

          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}

          href="#contact"
          className='px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 dark:bg-transparent'
        >Let&apos;s connect <Image src={assets.right_arrow_white} alt='' className='w-4' /> </motion.a>


        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          href="/resume"
          className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2 bg-white dark:text-black cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-100 transition-colors'
        >View résumé <Image src={assets.download_icon} alt='' className='w-4' /> </motion.a>
      </div>
    </div>
  )
}

export default Header

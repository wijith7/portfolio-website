import { toolGroups, coursework } from '@/assets/profileTools'
import React from 'react'
import Image from 'next/image'
import { assets, infoList } from '@/assets/assets'
import { motion } from "framer-motion"

const About = ({ isDarkMode }) => {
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

          <section id="tools" className="mt-9 scroll-mt-24 text-left" aria-labelledby="tools-title">
            <h3 id="tools-title" className="font-Ovo text-2xl">Tools I use</h3>
            <dl className="mt-3 divide-y divide-zinc-500/20 text-sm leading-relaxed">
              {toolGroups.map(([group, tools]) => (
                <div key={group} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-medium">{group}</dt>
                  <dd className="text-zinc-600 dark:text-zinc-300">{tools}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 rounded-2xl bg-violet-50 p-5 text-sm leading-relaxed dark:bg-violet-400/10">
              <h4 className="mb-1 font-medium text-violet-900 dark:text-violet-200">GIS &amp; cybersecurity · Postgraduate study</h4>
              <p>{coursework}</p>
            </div>
          </section>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default About

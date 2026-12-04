import React from 'react'
import Image from 'next/image'
import { assets, toolsData } from '@/assets/assets'
import { motion } from "framer-motion"

const About = ({ isDarkMode }) => {
  const focusAreas = [
    {
      title: 'Software & Data Engineering',
      description: 'APIs, Python, SQL, data pipelines, automation, system integration and maintainable software solutions.'
    },
    {
      title: 'Cloud & Monitoring Platforms',
      description: 'Azure-based workflows, telemetry, time-series data, dashboards, automated reporting and operational monitoring.'
    },
    {
      title: 'Field to Cloud',
      description: 'Hands-on exposure to data loggers, cameras, sensors, communications and the physical systems behind engineering data.'
    },
    {
      title: 'Engineering Consulting',
      description: 'Translating technical requirements into useful solutions while considering users, clients, reliability and business value.'
    }
  ]

  return (
    <motion.section
      id='about'
      className='w-full px-6 sm:px-[8%] py-20 scroll-mt-20'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='text-center mb-2 text-base sm:text-lg font-Ovo text-violet-600 dark:text-violet-400'
      >
        About me
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className='text-center text-3xl sm:text-5xl font-Ovo'
      >
        Building at the intersection of software, data and engineering
      </motion.h2>

      <div className='flex w-full flex-col lg:flex-row items-start gap-10 lg:gap-16 mt-12'>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className='w-56 sm:w-72 lg:w-80 mx-auto'
        >
          <Image
            src={assets.user_image}
            alt='Wijith Pathiranage'
            className='w-full rounded-3xl shadow-lg'
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='flex-1'
        >
          <div className='space-y-5 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-white/80'>
            <p>
              I began my professional journey in software engineering, working with application
              development, APIs, system integration and real-time technologies. That background still
              shapes how I approach data engineering today: I think in terms of architecture,
              maintainability, interfaces, failure modes and how the complete system fits together.
            </p>
            <p>
              After completing a Master of Data Science at Flinders University, I moved further into
              analytics, machine learning, data platforms and engineering data. I also worked as a
              Casual Academic teaching Neural Networks and Machine Learning, which strengthened my
              ability to explain complex technical ideas clearly.
            </p>
            <p>
              My current work in engineering consulting has added another dimension: understanding the
              physical world behind the data. Working with telemetry, monitoring systems and field
              equipment has shown me that a value on a dashboard may begin with a sensor, pass through
              a logger and communications network, move through cloud services and databases, and
              finally support an engineering decision.
            </p>
            <p>
              I also draw on experience from running my own business and working with digital marketing.
              It taught me to think about customers, usability, communication and value — skills that
              are particularly useful when turning technical capability into practical consulting
              outcomes.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-8'>
            {focusAreas.map((item) => (
              <div
                key={item.title}
                className='border border-gray-300 dark:border-white/20 rounded-2xl p-5 bg-white/60 dark:bg-white/5'
              >
                <h3 className='font-semibold text-gray-900 dark:text-white mb-2'>{item.title}</h3>
                <p className='text-sm leading-relaxed text-gray-600 dark:text-white/70'>{item.description}</p>
              </div>
            ))}
          </div>

          <h3 className='mt-9 mb-4 text-gray-700 font-Ovo dark:text-white/80 text-lg'>
            Tools and technologies I work with
          </h3>

          <ul className='flex flex-wrap gap-3 sm:gap-4'>
            {toolsData.map((tool, index) => (
              <motion.li
                whileHover={{ scale: 1.08, y: -3 }}
                className='flex items-center justify-center w-11 sm:w-14 aspect-square border border-gray-300 dark:border-white/20 rounded-xl'
                key={index}
              >
                <Image src={tool} alt='Technology tool' className='w-6 sm:w-7' />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default About

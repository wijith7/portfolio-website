import React from 'react'
import { motion } from "motion/react"

const milestones = [
  {
    year: '2022–2024',
    title: 'Master of Data Science',
    subtitle: 'Flinders University, South Australia',
    description:
      'Completed postgraduate study and research in Data Science, combining analytics, programming and research. My research explored hospital emergency department functionality using a graph-based approach.',
    tags: ['Data Science', 'Research', 'Machine Learning']
  },
  {
    year: '2024–2025',
    title: 'Academic recognition and teaching',
    subtitle: 'Research, awards and university teaching',
    description:
      'Received academic recognition including a Chancellor’s Commendation and Golden Key membership, and later worked as a Casual Academic supporting Neural Networks and Machine Learning.',
    tags: ['Teaching', 'Neural Networks', 'Academic Development']
  },
  {
    year: '2025',
    title: 'Transition into Australian engineering consulting',
    subtitle: 'Graduate Data Engineer',
    description:
      'Moved from an academic and software background into engineering consulting, working with real operational data, telemetry, cloud platforms and monitoring systems.',
    tags: ['Data Engineering', 'Azure', 'Consulting']
  },
  {
    year: '2025–2026',
    title: 'From dashboards to the field',
    subtitle: 'Understanding the complete monitoring chain',
    description:
      'Expanded from cloud and analytics work into hands-on exposure to cameras, loggers, sensors, communications and cabling. Field experience changed how I think about reliability and the data lifecycle.',
    tags: ['Field Instrumentation', 'Telemetry', 'Monitoring']
  },
  {
    year: '2026',
    title: 'Industry development',
    subtitle: 'Training, conferences and professional growth',
    description:
      'Continued building domain knowledge through Campbell Scientific training, ANCOLD 2026 and work across water, dams, mining and tailings monitoring environments.',
    tags: ['ANCOLD', 'Instrumentation', 'Digital Engineering']
  },
  {
    year: 'Next',
    title: 'Building broader software & data engineering capability',
    subtitle: 'Cloud architecture, automation and digital engineering',
    description:
      'My direction is toward dependable digital engineering systems that connect field assets, software, cloud platforms and analytics — while continuing to grow as an engineer and consultant.',
    tags: ['Cloud Architecture', 'DataOps', 'Software & Data Engineering']
  }
]

const AustralianJourney = () => {
  return (
    <motion.section
      id='journey'
      className='w-full px-6 sm:px-[8%] py-20 scroll-mt-20 bg-gray-50/70 dark:bg-white/[0.03]'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <p className='text-center mb-2 text-lg font-Ovo text-violet-600 dark:text-violet-400'>
        My Australian journey
      </p>
      <h2 className='text-center text-4xl sm:text-5xl font-Ovo'>
        From postgraduate study to real-world engineering
      </h2>
      <p className='text-center max-w-3xl mx-auto mt-5 mb-14 text-gray-600 dark:text-white/70 leading-relaxed'>
        Australia has been a major chapter in my professional development. It has taken me from
        postgraduate data science and research into teaching, engineering consulting, field experience
        and increasingly multidisciplinary digital engineering work.
      </p>

      <div className='max-w-5xl mx-auto relative'>
        <div className='absolute left-[15px] sm:left-[19px] top-2 bottom-2 w-px bg-violet-200 dark:bg-violet-400/30' />

        <div className='space-y-10'>
          {milestones.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              viewport={{ once: true }}
              className='relative pl-12 sm:pl-16'
            >
              <div className='absolute left-0 top-1 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs font-semibold shadow-md'>
                {index + 1}
              </div>

              <div className='border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 rounded-2xl p-5 sm:p-6'>
                <p className='text-sm font-semibold text-violet-700 dark:text-violet-300'>{item.year}</p>
                <h3 className='text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mt-1'>
                  {item.title}
                </h3>
                <p className='text-sm text-gray-500 dark:text-white/55 mt-1'>{item.subtitle}</p>
                <p className='mt-4 text-sm sm:text-base text-gray-600 dark:text-white/75 leading-relaxed'>
                  {item.description}
                </p>
                <div className='flex flex-wrap gap-2 mt-4'>
                  {item.tags.map(tag => (
                    <span
                      key={tag}
                      className='px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-400/10 text-violet-700 dark:text-violet-200 text-xs font-medium'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default AustralianJourney

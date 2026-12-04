'use client'
import React from 'react'
import { motion } from "motion/react"

const Experience = () => {
  const roles = [
    {
      name: 'Entura',
      logo: '/entura-logo.jpg',
      position: 'Graduate Data Engineer',
      period: 'Sep 2025 — Present',
      location: 'Australia',
      highlights: [
        'Developing cloud-based data pipelines, monitoring workflows and automated reporting for engineering and infrastructure applications.',
        'Working across telemetry, APIs, Azure services, SQL, Power BI and time-series data to turn operational data into useful engineering information.',
        'Supporting digital monitoring solutions across water, dams, mining and tailings environments while keeping reliability, traceability and maintainability in focus.',
        'Gaining hands-on exposure to field instrumentation including data loggers, cameras, sensors, communications equipment and cabling.',
        'Collaborating with engineers, field teams, project managers and clients to translate real operational needs into practical digital solutions.'
      ]
    },
    {
      name: 'Flinders University',
      logo: '/Flinders_University_Logo.jpg',
      position: 'Casual Academic',
      period: '2025',
      location: 'Adelaide, Australia',
      highlights: [
        'Supported teaching in Neural Networks and Machine Learning.',
        'Helped students understand technical concepts through practical explanation and problem solving.',
        'Built on my postgraduate research experience while strengthening communication and mentoring skills.'
      ]
    },
    {
      name: 'WSO2',
      logo: '/wso2-logo.png',
      position: 'Software Engineer',
      period: '2018 — 2020',
      location: 'Sri Lanka',
      highlights: [
        'Worked on software engineering, APIs, developer tooling and real-time technology in a product engineering environment.',
        'Contributed to application development, authentication and Docs-as-Code initiatives.',
        'Built a strong foundation in debugging, software architecture, system integration and maintainable engineering practices.'
      ]
    }
  ]

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.1 }}
      id="experience"
      className='w-full px-6 sm:px-[8%] py-20 scroll-mt-20'
    >
      <p className='text-center mb-2 text-lg font-Ovo text-violet-600 dark:text-violet-400'>Professional journey</p>
      <h2 className='text-center text-4xl sm:text-5xl font-Ovo'>Experience across software, data and engineering</h2>
      <p className='text-center max-w-3xl mx-auto mt-5 mb-12 text-gray-600 dark:text-white/70 leading-relaxed'>
        My career has moved across product software engineering, postgraduate data science, university
        teaching and engineering consulting. Each stage has added a different perspective to how I design,
        communicate and troubleshoot technical systems.
      </p>

      <div className='max-w-5xl mx-auto space-y-6'>
        {roles.map((role, index) => (
          <motion.article
            key={role.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className='border border-gray-300 dark:border-white/20 rounded-2xl p-6 sm:p-8 bg-white/60 dark:bg-white/5'
          >
            <div className='flex flex-col sm:flex-row gap-5 sm:items-start'>
              <div className='w-20 h-20 flex-shrink-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 flex items-center justify-center'>
                <img src={role.logo} alt={`${role.name} logo`} className='max-w-full max-h-full object-contain' />
              </div>

              <div className='flex-1'>
                <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-2'>
                  <div>
                    <h3 className='text-2xl font-semibold text-gray-900 dark:text-white'>{role.position}</h3>
                    <p className='text-violet-700 dark:text-violet-300 font-medium'>{role.name}</p>
                  </div>
                  <div className='text-sm text-gray-500 dark:text-white/60 md:text-right'>
                    <p>{role.period}</p>
                    <p>{role.location}</p>
                  </div>
                </div>

                <ul className='mt-5 space-y-2 text-sm sm:text-base text-gray-600 dark:text-white/75 leading-relaxed'>
                  {role.highlights.map((item) => (
                    <li key={item} className='flex gap-3'>
                      <span className='text-violet-600 mt-1'>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}

export default Experience

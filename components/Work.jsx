import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { motion } from "motion/react"
import { CardSkeleton } from './SkeletonLoader'

const Work = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isLoading, setIsLoading] = useState(true)

  const categories = ['All', ...new Set(workData.map(item => item.category))]
  const filteredProjects = selectedCategory === 'All'
    ? workData
    : workData.filter(project => project.category === selectedCategory)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 350)
    return () => clearTimeout(timer)
  }, [selectedCategory])

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.1 }}
      id='work'
      className='w-full px-6 sm:px-[8%] py-20 scroll-mt-20'
    >
      <p className='text-center mb-2 text-lg font-Ovo text-violet-600 dark:text-violet-400'>
        Engineering notes & portfolio
      </p>
      <h2 className='text-center text-4xl sm:text-5xl font-Ovo'>
        Learning in public
      </h2>
      <p className='text-center max-w-3xl mx-auto mt-5 mb-12 text-gray-600 dark:text-white/70 leading-relaxed'>
        I write about software, data, field instrumentation and the engineering context behind digital
        monitoring systems. These articles combine technical learning with first-hand professional
        experience while keeping client and project information confidential.
      </p>

      <div className='flex flex-wrap justify-center gap-3 mb-8'>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-black text-white dark:bg-white dark:text-black'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-darkHover dark:text-white dark:hover:bg-darkHover/70'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10'>
        {isLoading ? (
          Array.from({ length: 6 }).map((_, index) => <CardSkeleton key={index} />)
        ) : (
          filteredProjects.map((project) => (
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ duration: 0.3 }}
              key={project.title}
              className='border border-gray-300 dark:border-white/20 rounded-2xl p-5 hover:bg-lightHover hover:shadow-lg duration-300 dark:hover:bg-darkHover/50 flex flex-col group'
            >
              <div className='w-full h-48 mb-4 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800'>
                <img
                  src={project.bgImage}
                  alt={project.title}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                />
              </div>

              <div className='flex-1 flex flex-col'>
                {project.category && (
                  <span className='inline-block w-fit px-3 py-1 text-xs font-semibold rounded-full bg-violet-100 text-violet-800 dark:bg-violet-400/20 dark:text-violet-200 mb-3'>
                    {project.category}
                  </span>
                )}

                <h3 className='font-semibold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2'>
                  {project.title}
                </h3>

                <p className='text-sm text-gray-600 dark:text-white/70 mb-4 line-clamp-2 flex-1'>
                  {project.description}
                </p>

                {project.readTime && (
                  <div className='flex items-center gap-2 text-xs text-gray-500 dark:text-white/50 mt-auto pt-3 border-t border-gray-200 dark:border-white/10'>
                    <span>⏱️</span>
                    <span>{project.readTime} read</span>
                  </div>
                )}
              </div>
            </motion.a>
          ))
        )}
      </div>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        href="https://medium.com/@wijithpathiranage"
        target="_blank"
        rel="noopener noreferrer"
        className='w-max flex items-center justify-center gap-2 text-gray-700 border border-gray-500 rounded-full py-3 px-8 mx-auto mt-12 hover:bg-lightHover duration-300 dark:text-white dark:border-white/40 dark:hover:bg-darkHover'
      >
        View all articles on Medium
        <Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold} alt='' className='w-4' />
      </motion.a>
    </motion.section>
  )
}

export default Work

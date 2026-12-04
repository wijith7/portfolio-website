import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false)
  const sideMenuRef = useRef()

  const openMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(-16rem)'
  }

  const closeMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(16rem)'
  }

  useEffect(() => {
    const handleScroll = () => setIsScroll(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    ['Home', '#top'],
    ['About', '#about'],
    ['Australian Journey', '#journey'],
    ['Experience', '#experience'],
    ['Insights', '#work'],
    ['Achievements', '#achievements'],
    ['Contact', '#contact']
  ]

  return (
    <>
      <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-88%] dark:hidden'>
        <Image src={assets.header_bg_color} alt='' className='w-full' />
      </div>

      <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all ${
        isScroll
          ? 'bg-white/80 backdrop-blur-lg shadow-sm dark:bg-darkTheme/90 dark:shadow-white/10'
          : ''
      }`}>
        <a href="#top">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            alt='Wijith Pathiranage'
            className='w-28 cursor-pointer mr-8'
          />
        </a>

        <ul className={`hidden lg:flex items-center gap-6 rounded-full px-8 py-3 text-sm ${
          isScroll
            ? ''
            : 'bg-white/60 shadow-sm dark:border dark:border-white/20 dark:bg-transparent'
        }`}>
          {navItems.map(([label, href]) => (
            <li key={label}>
              <a className='font-Ovo hover:text-violet-600 dark:hover:text-violet-300 transition-colors' href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-4'>
          <button
            onClick={() => setIsDarkMode(prev => !prev)}
            aria-label='Toggle dark mode'
          >
            <Image src={isDarkMode ? assets.sun_icon : assets.moon_icon} alt='' className='w-6' />
          </button>

          <a
            href="/resume"
            className='hidden md:flex items-center gap-2 px-6 py-2.5 border border-gray-500 rounded-full font-Ovo dark:border-white/40'
          >
            Resume
          </a>

          <button className='block lg:hidden ml-2' onClick={openMenu} aria-label='Open navigation'>
            <Image src={isDarkMode ? assets.menu_white : assets.menu_black} alt='' className='w-6' />
          </button>
        </div>

        <ul
          ref={sideMenuRef}
          className='flex lg:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 dark:bg-darkHover dark:text-white'
        >
          <button className='absolute right-6 top-6' onClick={closeMenu} aria-label='Close navigation'>
            <Image src={isDarkMode ? assets.close_white : assets.close_black} alt='' className='w-5 cursor-pointer' />
          </button>

          {navItems.map(([label, href]) => (
            <li key={label}>
              <a className='font-Ovo' onClick={closeMenu} href={href}>{label}</a>
            </li>
          ))}
          <li><a className='font-Ovo' onClick={closeMenu} href="/resume">Resume</a></li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar

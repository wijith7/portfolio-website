import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

const Navbar = ({ isDarkMode, setIsDarkMode }) => {

  const [isScroll, setIsScroll] = useState(false)
  const sideMenuRef = useRef();

  const openMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(-16rem)'
  }

  const closeMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(16rem)'
  }

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (scrollY > 50) {
        setIsScroll(true)
      } else {
        setIsScroll(false)
      }
    })
  }, [])

  return (
    <>
      <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-88%] dark:hidden '>
        <Image src={assets.header_bg_color} alt='' className='w-full' />
      </div>

      <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center 
        justify-between z-50 ${isScroll ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20" : ""}`}>
        <a href="#top">
          <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt='' className='w-28 
            cursor-pointer mr-14'/>
        </a>

        <ul className={`hidden md:flex items-center gap-6 lg:gap-8
        rounded-full px-12 py-3 ${isScroll ? "" : "bg-white shadow-sm bg-opacity-50 dark: border dark:border-white/50 dark:bg-transparent"} `}>
          <li><a className='font-Ovo' href="#top">Home</a></li>

          <li className='relative group'>
            <span className='font-Ovo cursor-pointer'>About</span>
            <ul className='absolute left-0 top-full pt-2 hidden group-hover:block transition-all duration-300 w-48'>
              <div className='bg-white dark:bg-darkHover shadow-lg rounded-lg py-2 border dark:border-white/10'>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#about">About me</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#experience">Experience</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#achievements">Achievements</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#certifications">Certifications</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="/resume">Resume</a></li>
              </div>
            </ul>
          </li>

          <li className='relative group'>
            <span className='font-Ovo cursor-pointer'>Portfolio</span>
            <ul className='absolute left-0 top-full pt-2 hidden group-hover:block transition-all duration-300 w-48'>
              <div className='bg-white dark:bg-darkHover shadow-lg rounded-lg py-2 border dark:border-white/10'>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#impact">Professional impact</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#publications">Publications</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#work">Articles &amp; projects</a></li>
                <li><a className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-darkTheme font-Ovo' href="#gallery">Gallery</a></li>
              </div>
            </ul>
          </li>

          <li><a className='font-Ovo' href="#contact">Contact me</a></li>
        </ul>

        <div className='flex items-center gap-4'>

          <button onClick={() => setIsDarkMode(prev => !prev)}>
            <Image src={isDarkMode ? assets.sun_icon : assets.moon_icon} alt='' className='w-6' />
          </button>

          <a href="#contact" className='hidden lg:flex items-center gap-3 px-10 
            py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo dark:border-white/50'>Contact
            <Image src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon} alt='' className='w-3' /></a>

          <button className='block md:hidden ml-3' onClick={openMenu}>
            <Image src={isDarkMode ? assets.menu_white : assets.menu_black} alt='' className='w-6' />
          </button>

        </div>
        {/* -----------------------mobile menu ---------------*/}

        <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64
              top-0 bottom-0 w-64 z-50 h-screen overflow-y-auto bg-rose-50 transition duration-500 dark:bg-darkHover dark:text-white'>

          <div className='absolute right-6 top-6' onClick={closeMenu}>
            <Image src={isDarkMode ? assets.close_white : assets.close_black} alt='' className='w-5
                  cursor-pointer' />
          </div>

          <li><a className='font-Ovo' onClick={closeMenu} href="#top">Home</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#about">About me</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#experience">Experience</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#achievements">Achievements</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#impact">Professional impact</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#publications">Publications</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#work">Articles &amp; projects</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="/resume">Résumé</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#certifications">Certifications</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#gallery">Gallery</a></li>
          <li><a className='font-Ovo' onClick={closeMenu} href="#contact">Contact me</a></li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar

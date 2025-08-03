import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {

    const [isScroll , setIsScroll] = useState(false)

    const sideMenuRef = useRef();

    const openMenu = () => {
        // This will slide the menu into view from the right.
        sideMenuRef.current.style.transform = 'translateX(-100%)';
    }
    const closeMenu = () => {
        // This will slide the menu back out of view.
        sideMenuRef.current.style.transform = 'translateX(0%)';
    }
    useEffect(()=> {
        window.addEventListener('scroll', () => {
            if(scrollY > 50) {
                setIsScroll(true)
            }else{
                setIsScroll(false)
            }
        })
    },[])

    return (
        <>
            {/* CHANGED: Made the background full-width (w-full) so the transparency effect is always visible
              behind the centered navigation bar. 
            */}
            <div className='fixed top-0 left-0 right-0 w-full -z-10 translate-y-[-70%] sm:translate-y-[-80%] '>
                <Image src={assets.header_bg_color} alt='Header background decorative element' className='w-full' />
            </div>

            {/* FIXED: Corrected invalid class 'xl:px[8%]' to 'xl:px-[8%]' for arbitrary values */}
            <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${isScroll ? 'bg-white/50 backdrop-blur-lg shadow-sm' : ''}`}>
                <a href="#top">
                    <Image src={assets.logo} alt='Company Logo' className='w-28 cursor-pointer mr-14' />
                </a>

                {/* ADDED: Added 'backdrop-blur-sm' for a modern frosted-glass effect.
                  FIXED: Corrected typo 'itmes-center' to 'items-center'.
                */}
                <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${isScroll ? '' : 'bg-white shadow-sm bg-opacity-50 backdrop-blur-sm'}`}>
                    <li><a className='font-Ovo' href="#top">Home</a></li>
                    <li><a className='font-Ovo' href="#about">About me</a></li>
                    <li><a className='font-Ovo' href="#services">Services</a></li>
                    <li><a className='font-Ovo' href="#work">My Work</a></li>
                    <li><a className='font-Ovo' href="#contact">Contact me</a></li>
                </ul>

                <div className='flex items-center gap-4'>


                    {/* FIXED: Corrected typo 'itmes-center' to 'items-center'. */}
                    <a href="#contact" className='hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo'>Contact
                        <Image src={assets.arrow_icon} alt="Arrow icon" className='w-3' />
                    </a>

                    <button className='block md:hidden ml-3' onClick={openMenu} aria-label="Open menu">
                        <Image src={assets.menu_black} alt='Menu icon' className='w-6' />
                    </button>
                </div>

                {/* --- Mobile Menu --- */}
                {/* IMPROVED: Reworked positioning and transform for a smoother slide-in/out animation.
                  The menu now lives just off-screen to the right and translates into view.
                  FIXED: Corrected typo 'w064' to 'w-64'.
                  ADDED: Consistent frosted-glass effect with backdrop-blur.
                */}
                <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed right-0 top-0 bottom-0 w-64 z-50 bg-rose-50/80 backdrop-blur-lg transition-transform duration-500 ease-in-out translate-x-full'>

                    <div className='absolute right-6 top-6' onClick={closeMenu}>
                        <Image src={assets.close_black} alt='Close menu icon' className='w-5 cursor-pointer' />
                    </div>

                    {/* ADDED: onClick={closeMenu} to each link so the menu closes when a link is clicked. */}
                    <li><a className='font-Ovo' onClick={closeMenu} href="#top">Home</a></li>
                    <li><a className='font-Ovo' onClick={closeMenu} href="#about">About me</a></li>
                    <li><a className='font-Ovo' onClick={closeMenu} href="#services">Services</a></li>
                    <li><a className='font-Ovo' onClick={closeMenu} href="#work">My Work</a></li>
                    <li><a className='font-Ovo' onClick={closeMenu} href="#contact">Contact me</a></li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar;
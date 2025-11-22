import React, { useEffect, useState } from 'react'
import { FcHome } from "react-icons/fc";
import { IoMenu } from "react-icons/io5";
import { ImCross } from "react-icons/im";

const Navbar = () => {

    const [showMobileMenu, setShowMobileMenu] = useState(false)
    useEffect(() => {
        if (showMobileMenu) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        return () => {
            document.body.style.overflow = 'auto'
        };
    }, [showMobileMenu])


    return (
        <div className='absolute top-0 left-0 w-full z-10'>

            <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 ig-px-32 bg-transparent'>
                <FcHome />
                <ul className='hidden md:flex gap-7 text-white '>
                    <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
                    <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a><a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a><a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
                </ul>

                <button className='hidden md:block bg-white px-8 py-2 rounded-full' > <a href="#Contact"> Sign up</a></button>
                <IoMenu onClick={() => setShowMobileMenu(true)} className='md:hidden w-7' />
            </div>
            {/*--------mobile-menu------*/}
            <div className={`md:hidden ${showMobileMenu ? `fixed w-full` : 'h-0 w-0'}  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
                <div className='flex justify-end p-6 cursor-pointer'>
                    <ImCross onClick={() => setShowMobileMenu(false)} className='w-6 cursor-pointer' />
                </div>
                <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-ig font-medium'>
                    <a onClick={() => setShowMobileMenu(false)} href="#header" className='px-4 py2 rounded-full inline-block'>Home</a>

                    <a onClick={() => setShowMobileMenu(false)} href="#About" className='px-4 py2 rounded-full inline-block'>About</a>

                    <a onClick={() => setShowMobileMenu(false)} href="#projects" className='px-4 py2 rounded-full inline-block'>Projects</a>

                    <a onClick={() => setShowMobileMenu(false)} href="#testimonails" className='px-4 py2 rounded-full inline-block'>Testimonails</a>
                </ul>
            </div>
        </div>
    )
}

export default Navbar
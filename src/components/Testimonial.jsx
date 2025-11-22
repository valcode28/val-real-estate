import React from 'react'
import { motion } from "motion/react"


const Testimonial = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className='container mx-auto py-10  lg:px-32 w-full overflow-hidden' id='Testimonials'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center' >Customers <span className='underline underline-offset-4 decoration-1 font-light'>Testimonials</span></h1>
            <p className='text-center text-purple-800 mb-12 max-w-80 mx-auto'>Real Stories from Those Who Found Home with us</p>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
                <div className=' max-w-[340px] shadow-lg rounded px-16 py-1 text-center w-60 h-60 mx-auto'>
                    <img className='rounded-full mx-auto mb-4 w-20' src="/public/Elvissty 20190907_092510.jpg" alt="" />
                    <h1 className='text-sm text-gray-700 font-medium'>Donald slim</h1>
                    <p className='text-gray-500 mb-4 text-[12px]'>Marketing manager</p>
                    <p>⭐⭐⭐⭐</p>
                    <p className='text-gray-600 text-[8px]'> From the very first meeting,they understood my vision and helped me find te perfect property.</p>
                </div>
                <div className=' max-w-[340px] shadow-lg rounded px-16 py-1 text-center w-60 h-60 mx-auto'>
                    <img className='rounded-full mx-auto mb-4 w-20' src="/public/Koziy 20191010_223848.jpg" alt="" />
                    <h1 className='text-sm text-gray-700 font-medium'>Val hacker</h1>
                    <p className='text-gray-500 mb-4 text-sm'>UI/UX Designer</p>
                    <p>⭐⭐⭐</p>
                    <p className='text-gray-600 text-[8px]'>Their attention to details and commitment to client satifaction is unmatched.</p>
                </div>
                <div className=' max-w-[340px] shadow-lg rounded px-16 py-1 text-center w-60 h-60 mx-auto'>
                    <img className='rounded-full mx-auto mb-4 w-20' src="/public/Screenshot_20211226-181251-1.jpg" alt="" />
                    <h1 className='text-sm text-gray-700 font-medium'>Lisa Amanda</h1>
                    <p className='text-gray-500 mb-3 text-sm'>Co-Founder</p>
                    <p>⭐⭐⭐⭐⭐</p>
                    <p className='text-gray-600 text-[7px]'>In our first meeting, they truly understood what I wanted and helped me secure the perfect property.</p>
                </div>
            </div>
        </motion.div>

    )
}

export default Testimonial
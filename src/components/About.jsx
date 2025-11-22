import React from 'react'
import { IoHome } from "react-icons/io5";
import { motion } from "motion/react"


const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }} className='flex flex-col items-center justify-center container mx-auto p-14 md:px 20 ig:px-32 w-full overflow-hidden' id='About'>
      <h1 className='text-2x1 sm:text-4xl font-bold mb-2'>About <span className='underline underline-offset-4 decoration-1 under font-light decoration-purple-900'>Our Brand</span></h1>
      <p className='text-gray-500 max-w-80 text-center mb-8'>Where Property Passion Meets Your Dream Vision</p>
      <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
        <IoHome className='text-orange-500' />
        <img className='w-full sm:w-1/2 max-w-lg rounded-t-full rounded-bl-full' src="/header_img.jpg" alt="" />
        <div className='flex flex-col items-center md:items-startmt-10 text-gray-600'>
          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>

            <div>
              <p className='text-4xl font-medium text-green-700'>2+</p>
              <p>Years of Expertise</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>5+</p>
              <p>Projects Completed</p>
            </div><div>
              <p className='text-4xl font-medium text-yellow-300'>12+</p>
              <p>Million Sq. Ft. Delivered</p>
            </div><div>
              <p className='text-4xl font-medium text-orange-400'>16+</p>
              <p>Active Projects Underway</p>
            </div>
          </div>
          <p className='my-10 max-w-lg'></p>
          <button className='bg-purple-900 text-white px-8 py-2 rounded'>Learn more</button>
        </div>

      </div>

    </motion.div>
  )
}

export default About
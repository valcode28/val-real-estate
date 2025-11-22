import React, { useState } from 'react'
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "motion/react"



const Project = () => {

    return (
        <motion.div
            initial={{ opacity: 0, x: -200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
            <p className='text-center text-gray-500 mb-8 max-w-80  mx-auto'>Crafting spaces, Building legacies-Exploring our porfolio</p>
            {/*slider buttons */}
            <div className='flex justify-end items-center mb-8'>
                <button className='p-3 bg-gray-500 rounded mr-2' aria-label='Previous Project'>
                    <FaArrowLeft />
                </button>
                <button className='p-3 bg-purple-800 rounded mr-2' aria-label='Previous Project'>
                    <FaArrowRight />
                </button>
            </div>
            {/*Project slider container */}
            <div className='overflow-hidden grid grid-cols-1 md:grid-cols-5 gap-5 transform duration-500 ease-in-out' >
                <div>
                    <img src="/house11.jpg" alt="Header Image" />
                    <div className='inline-block bg-white w-0.15/4 px-4 py-2 shadow-md'>

                        <h2 className='text-xl font-semibold text-gray-800  '>title: "Brick"</h2>
                        <p className='text-gray-500 text-sm'>price: "$1,70,000"</p>
                        <p>Loaction: "Yakima"</p>
                    </div>
                </div>
                <div>
                    <img src="/house8.jpg" alt="Header Image" />
                    <div className='inline-block bg-white w-0.15/4 px-4 py-2 shadow-md' >
                        <h2 className='text-xl font-semibold text-gray-800  '>title: "shutter"</h2>
                        <p className='text-gray-500 text-sm'> price: "$2,30,000"</p>
                        <p>Loaction: "iceland"</p>
                    </div>
                </div>          <div>
                    <img src="/house6.jpg" alt="Header Image" />
                    <div className='inline-block bg-white w-0.15/4 px-4 py-2 shadow-md'>
                        <h2 className='text-xl font-semibold text-gray-800  '>title: " Cloud Sky"</h2>
                        <p className='text-gray-500 text-sm'>price: "$7,50,000"</p>
                        <p>Loaction: "NY"</p>
                    </div>
                </div>          <div>
                    <img src="/house8.jpg" alt="Header Image" />
                    <div className='inline-block bg-white w-0.15/4 px-4 py-2 shadow-md'>
                        <h2 className='text-xl font-semibold text-gray-800  '>title: "skyline"</h2>
                        <p className='text-gray-500 text-sm'>price: "$50,000"</p>
                        <p>Loaction: "Alabama"</p>
                    </div>
                </div>          <div>
                    <img src="/house9.jpg" alt="Header Image" />
                    <div className='inline-block bg-white w-0.15/4 px-4 py-2 shadow-md'>
                        <h2 className='text-xl font-semibold text-gray-800  '>title: "Haven"</h2>
                        <p className='text-gray-500 text-sm'>price: "$1,50,000"</p>
                        <p>Loaction: "Montana"</p>
                    </div>
                </div>

                <div>

                </div>
            </div>

        </motion.div>
    )
}

export default Project
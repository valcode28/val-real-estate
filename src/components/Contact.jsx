import React from 'react'
import { toast } from 'react-toastify';
import { motion } from "motion/react"


const Contact = () => {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "a7c08675-9468-48c1-b5b0-8faa603233cb");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            toast.success("Form Submitted Successfully")
            event.target.reset();
        } else {
            console.log("Error", data);
            toast.error(data.message)
            setResult("");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>

            <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center' >Contact <span className='underline underline-offset-4 decoration-1 font-light decoration-purple-800'>With Us</span></h1>
            <p className='text-center text-purple-800 mb-12 max-w-80 mx-auto'>Read to make a move?  Let's Build Your Future Together</p>

            <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8' >
                <div className='flex flex-wrap'>
                    <div className='w-full md:w-1/2 text-left'>
                        Your Name
                        <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' type="text" name='Name' placeholder='Valeria' required />
                    </div>
                    <div className='w-full md:w-1/2 text-left md:pl-4'>
                        Your Email
                        <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' type="email" name='Email' placeholder='Valeriagreenxx@gmail.com' required />
                    </div>
                    <div className='w-full md:w-1/2 md:pl-4'>
                        Phone
                        <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2 ' type="contact" name='Contact' placeholder='08088987072' required />
                    </div>
                </div>
                <div>
                    Message
                    <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
                        name="Message" placeholder='Tell us how we can help you' required></textarea>
                </div>
                <button className='bg-purple-800 text-white py-2 px-12 mb-10 rounded'>{result ? result : "Send Message"}</button>
            </form>



        </motion.div>
    )
}

export default Contact
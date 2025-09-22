import { motion } from 'framer-motion';
import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const LandingPage = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed ="-0.3" className='w-full h-screen bg-black text-white pt-1'>
      <div className='textstructure mt-40 px-15'>
        <div className='masker'>
            <h1 className='uppercase text-[6.5vw] leading-[6vw] text-["Founders_Grotesk_X-Condensed"] font-bold'>WE CREATE</h1>   
        </div>
        <div className='flex w-fit items-center'>
          <motion.div initial={{width:0}} 
          animate={{width:"7vw"}} 
          transition={{ease:[0.45, 0, 0.55, 1], duration:1}}
          className='w-[7vw] h-[4.5vw] mt-[0.9vw] mr-[0.8vw] rounded-md overflow-hidden bg-amber-700'>
            <img className='w-full h-full bg-cover bg-center' src="https://images.unsplash.com/photo-1468436139062-f60a71c5c892?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D" alt="" />
          </motion.div>
          <div className='masker'>
            <h1 className='uppercase text-[6.5vw] leading-[6vw] text-["Founders_Grotesk_X-Condensed"] font-bold'>Eye-opening</h1> 
        </div>
        </div>
        <div className='masker'>
            <h1 className='uppercase text-[6.5vw] leading-[6vw] text-["Founders_Grotesk_X-Condensed"] font-bold'>Presentations</h1>   

        </div>
      </div>
      <div className='border-t-[1px] border-zinc-700 mt-28 flex justify-between items-center py-5 text-white'>
            <p className='text-md font-light tracking-tight leading-none px-15'>For public and private companies</p>
            <p className='text-md font-light tracking-tight leading-none px-15'>From the first pitch to IPO</p>
            <div className='flex justify-center items-center gap-[-20]'>
            <button className='hover:bg-white hover:text-black transition ease-in-out duration-700 backdrop-blur-xl focus:outline-2 focus:outline-offset-2
                                text-xs font-semibold tracking-tight rounded-[20px] border-[1px] border-white px-2 py-2 mr-3'>START THE PROJECT</button>
            <button className='hover:bg-white hover:text-black transition ease-in-out duration-700 backdrop-blur-xl focus:outline-2 focus:outline-offset-2
                                w-8 h-8 rounded-[50%] text-white border-white border-[1px] justify-center px-1.5 items-center mr-10'>
                <span className='rotate-[<-25deg>]'>
                <FaArrowRight />
                </span>
                </button>
            </div>
      </div>
    </div>
  )
}

export default LandingPage

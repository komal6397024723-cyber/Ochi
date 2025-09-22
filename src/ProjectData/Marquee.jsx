import { motion } from 'framer-motion'
import React from 'react'

const Marquee = () => {
 
  return (
    <div data-scroll data-scroll-section data-scroll-speed="0.1" className='w-full py-15 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
      <div className='text border-t-2 border-b-2 border-zinc-300 flex whitespace-nowrap overflow-hidden '>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease: "linear", repeat:Infinity, duration:5 }} 
        className='text-[20vw] leading-none uppercase pt-7 pb-7 pr-20 text-["Founders_Grotesk_X-Condensed"] font-bold'>
            we are ochi</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease: "linear", repeat:Infinity, duration:5 }} 
        className='text-[20vw] leading-none uppercase pt-7 pb-7 pr-20 text-["Founders_Grotesk_X-Condensed"] font-bold'>
            we are ochi</motion.h1>
      </div>
    </div>
  )
}

export default Marquee

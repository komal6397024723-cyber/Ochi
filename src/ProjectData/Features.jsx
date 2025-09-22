import { motion, useAnimation } from 'framer-motion'
import React from 'react'



const Features = () => {

    const cards = [useAnimation(), useAnimation()]

    const handleHover = (index)=>{
        cards[index].start({y:"0%"})
    }
    const handleHoverEnd = (index)=>{
        cards[index].start({y:"100%"})
    }

  return (
    <div className='w-full py-15 bg-black'>
        <div className='w-full px-15 border-b-[1px] border-zinx-700 pb-15'>
            <h1 className='text-6xl tracking-tight text-white'>Featured projects</h1>
        </div>
        <div className='px-20'>
            <div className='cards w-full flex gap-10 mt-10'>
                <motion.div 
                        onMouseEnter={()=>handleHover(0)}
                        onHoverEnd={()=>{handleHoverEnd(0)}} 
                        className='relative cardcontainer w-1/2 h-[75vh]'>
                    <h1 className='absolute flex overflow-hidden z-[9] left-full -translate-x-[50%] top-1/2 -translate-y-[50%] text-7xl leading-none tracking-tight text-[#CDEA68]'>
                        {"MATHHRON".split('').map((item, index)=>
                        <motion.span initial={{y:"100%"}}
                        animate = {cards[0]}
                        transition={{ease:[0.45, 0, 0.55, 1], delay:index*0.05}} 
                        className="inline-block">
                         {item}
                         </motion.span>)}
                    </h1>
                    <div className='card w-full h-full rounded-xl overflow-hidden'>
                        <img className='w-full h-full bg-cover ' src="https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-1326x1101.png" alt="" />
                    </div>
                </motion.div>
                <motion.div 
                        onHoverStart={()=>handleHover(1)}
                        onHoverEnd={()=>{handleHoverEnd(1)}} 
                        className='relative cardcontainer w-1/2 h-[75vh]'>
                     <h1 className='absolute flex overflow-hidden z-[9] right-full translate-x-[50%] top-1/2 -translate-y-[50%] text-7xl leading-none tracking-tight text-[#CDEA68]'>
                        {"VISE".split('').map((item, index)=>
                        <motion.span initial={{y:"100%"}}
                        animate = {cards[1]}
                        transition={{ease:[0.45, 0, 0.55, 1], delay:index*0.05}} 
                        className="inline-block">
                         {item}
                         </motion.span>)}
                     </h1>
                    <div className='card w-full h-full rounded-xl overflow-hidden'>
                        <img className='w-full h-full bg-cover ' src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png" alt="" />
                    </div>
                </motion.div>
            </div>
        </div>
    </div>
  )
}

export default Features

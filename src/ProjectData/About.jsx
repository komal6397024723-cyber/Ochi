import React from 'react'

const About = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed ="-0.07" className='w-full p-15 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black'>
      <h1 className='font-["Neue_Montreal"] leading-[4vw] text-[4vw] tracking-tight'>We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</h1>
      <div className='flex gap-20 py-10 px-0 w-full border-t-[2px] mt-20 border-[#a1b562]'>
        <div className='w-1/2'>
            <h1 className='text-6xl'>How we can help:</h1>
            <button className='flex items-center gap-8 px-7 py-4 mt-10 bg-black rounded-full text-white text-[1.1vw]'>READ MORE
                <div className='h-3 w-3 bg-white rounded-full'></div>
            </button>
        </div>
        <div className='w-1/2 h-[65vh] rounded-2xl bg-amber-400'>
         <img className='h-full w-full bg-cover bg-center' src="https://images.unsplash.com/photo-1593349480506-8433634cdcbe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJvYm90fGVufDB8fDB8fHww" alt="" />
        </div>
      </div>
    </div>
  )
}

export default About

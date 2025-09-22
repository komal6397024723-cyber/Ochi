import React from 'react'

const BottomCards = () => {
  return (
    <div className='w-full h-screen flex gap-5 items-center px-25 bg-zinc-900'>
      <div className='cardcontainer h-[50vh] w-1/2'>
         <div className='card relative rounded-xl w-full h-full flex justify-center items-center bg-[#004D43]' >
            <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='hover:bg-white hover:text-black transition ease-in-out duration-700 backdrop-blur-xl focus:outline-2 focus:outline-offset-2 px-3 py-2 absolute left-[3%] top-[84%] rounded-4xl border-[1px] border-white'>@2019-2025</button>
         </div>
      </div>
      <div className='cardcontainer flex relative gap-5 w-1/2 h-[50vh]'>
         <div className='card flex justify-center items-center rounded-xl w-1/2 h-full bg-zinc-600' > 
            <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
            <button className='hover:bg-white hover:text-black transition ease-in-out duration-700 backdrop-blur-xl focus:outline-2 focus:outline-offset-2 px-3 py-2 absolute left-[3%] top-[84%] rounded-4xl border-[1px] border-white'>RATING 5.0 ON CLUTCH</button>
         </div>
         <div className='card flex justify-center items-center relative rounded-xl w-1/2 h-full bg-[#212121]' > 
             <img className='h-32 w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
            <button className='hover:bg-white hover:text-black transition ease-in-out duration-700 backdrop-blur-xl focus:outline-2 focus:outline-offset-2 px-3 py-2 absolute left-[3%] top-[84%] rounded-4xl border-[1px] border-white'>BUSINESS BOOTCAMP ALUMNI</button>
         </div>
      </div>
    </div>
  )
}

export default BottomCards

import React from 'react'
import Navbar from './ProjectData/Navbar'
import LandingPage from './ProjectData/LandingPage'
import Marquee from './ProjectData/Marquee'
import About from './ProjectData/About'
import EyesPart from './ProjectData/EyesPart'
import Features from './ProjectData/Features'
import BottomCards from './ProjectData/BottomCards'
import Footer from './ProjectData/Footer'
import LocomotiveScroll from 'locomotive-scroll';



const App = () => {

  const locomotiveScroll = new LocomotiveScroll();
  
  return (
    <div className='w-full min-h-screen text-white bg-black'>
      <Navbar/>
      <LandingPage/>
      <Marquee/>
      <About/>
      <EyesPart/>
      <Features />
      <BottomCards/>
      <Footer />
    </div>
  )
}

export default App

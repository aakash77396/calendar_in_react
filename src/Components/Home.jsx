import React from 'react'
import NavBar from './NavBar'
import SlideBar from './SlideBar'
import Footer from './Footer'
import Calendar from './Calendar'

function Home() {
  return (
    <div className='min-h-screen'>
      <NavBar />
      <div className='flex' >
        <SlideBar />
        <Calendar />
      </div>
      <Footer />
    </div>
  )
}

export default Home

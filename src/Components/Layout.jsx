import React, { Children } from 'react'
import NavBar from './NavBar'
import Footer from './Footer'
import SlideBar from './SlideBar'
import { Outlet } from 'react-router-dom'


function Layout() {
  return (
    <div className='min-h-screen flex flex-col' >
      {/* Navbar */}
      <NavBar />

      <div className='flex flex-1'>
        {/* Slidebar */}
        <SlideBar />

        {/* main component */}
        <main className='flex-1 p-5'>
          <Outlet/>
        </main>
      </div>

      <Footer />

    </div>
  )
}

export default Layout

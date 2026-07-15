import React from 'react'
import { NavLink } from 'react-router-dom'

function SlideBar() {
  return (
    <div className=' bg-pink-300 h-[90vh]' >
      <ul className='min-w-[15vw]'>
        <NavLink to="/first" ><li className='p-5 border-b-2' >First</li> </NavLink>
        <NavLink to="/second" ><li className='p-5 border-b-2' >Second</li> </NavLink>
        <NavLink to="/third" ><li className='p-5 border-b-2' >Third</li> </NavLink>
        <NavLink to="/fourth" ><li className='p-5 border-b-2' >Fourth</li> </NavLink>
        <NavLink to="/fifth" ><li className='p-5 border-b-2' >Fifth</li> </NavLink>
        <NavLink to="/sixth" ><li className='p-5 border-b-2' >Sixth</li> </NavLink>
      </ul>
    </div>
  )
}

export default SlideBar

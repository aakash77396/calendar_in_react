import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import Home from './Components/Home'
import Layout from './Components/Layout'
import First from './Components/First'
import Second from './Components/Second'
import Third from './Components/Third'
import Fourth from './Components/Fourth'
import Fifth from './Components/Fifth'
import Sixth from './Components/Sixth'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path='/' element={<Home />} />
            <Route path='/first' element={<First />} />
            <Route path='/second' element={<Second />} />
            <Route path='/third' element={<Third />} />
            <Route path='/fourth' element={<Fourth />} />
            <Route path='/fifth' element={<Fifth />} />
            <Route path='/sixth' element={<Sixth />} />
            
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

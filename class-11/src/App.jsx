import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import { Routes,Route } from 'react-router-dom'

const App = () => {
  return (
    <div className='bg-black h-screen text-white flex items-center justify-center'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </div>
  )
}

export default App


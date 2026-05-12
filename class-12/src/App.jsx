import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import About from './pages/About'

const App = () => {
  return (
    <div className='bg-black text-white min-h-screen'>
      
      {/* Navbar always visible */}
      <Nav />

      {/* Pages */}
      <div className='flex items-center justify-center h-[90vh] text-3xl font-bold'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </div>

    </div>
  )
}

export default App
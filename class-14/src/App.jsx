import React from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="bg-black w-full h-screen text-3xl font-bold">
      <Navbar />
      <Section/>
      <Footer/>
      

    </div>
  )
}

export default App
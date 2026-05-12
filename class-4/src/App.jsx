import React from 'react'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='bg-black h-screen'>
       <button
        
        onClick={function(){
           console.log("button clicked ")
        }}
       
        className='active:scale-95 bg-emerald-600 text-white rounded-4xl px-5 py-5 m-2'>
       
       click to check 

       </button>
    </div>
  )
}

export default App

import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {
    
  const [counter, setCounter] = useState(0)

  useEffect(() => {
     console.log('useEffect is running')
  },[])


  return (
    <div className='bg-black min-h-screen text-2xl text-white felx items-start'>
         <h1>{counter}</h1>
         <button onClick={()=>{
             setCounter(counter+1)
         }}
         className='border rounded-2xl border-amber-300  px-5 py-3 '
         >Increase</button>
    </div>
  )
}

export default App

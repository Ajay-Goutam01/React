import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
  
  function btnClick(){
    setNum(prev => prev + 1)
  }

  return (
    <div className='bg-black h-screen text-white flex flex-col items-center gap-4'>
      
      <h1 className='text-4xl'>{num}</h1>

      <button 
        onClick={btnClick} 
        className='px-4 py-2 border border-amber-200 rounded-3xl'
      >
        Increase
      </button>

    </div>
  )
}

export default App
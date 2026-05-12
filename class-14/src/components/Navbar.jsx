import React, { useContext } from 'react'
import { use } from 'react'
import { ThemeContextData } from '../context/ThemeContext'


const Navbar = () => {
  
  const [theme,setTheme]= useContext(ThemeContextData)
  
 return (
    <div className='bg-amber-700 w-full p-5 flex justify-between'>
      <h1>This is Navbar </h1>
      <h2>{theme}</h2>

      <button onClick={()=>{
        if(theme=='yellow'){
          setTheme('dark')
        }else{
          setTheme('yellow')
        }
      }} className=' border rounded-2xl border-amber-100 text-sm p-3 active:scale-90 bg-green-700 cursor-pointer'>Change Theme</button>
    
    </div>
  )
}

export default Navbar

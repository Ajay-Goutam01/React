import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'

const Section = () => {
  return (
    <div className='bg-slate-500 flex justify-between p-5 h-[85vh]'>
         
         <Section1 />
         <Section2 />
      
    </div>
  )
}

export default Section

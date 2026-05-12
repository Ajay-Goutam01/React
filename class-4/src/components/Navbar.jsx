import React from 'react'

const Navbar = (props) => {
  return (
    <div 
      style={{ backgroundColor: props.color }} 
      className='flex items-center justify-between text-white px-10 py-5'
    >
      <h2 className='text-xl font-bold'>{props.title}</h2>

      <div className='flex gap-7'>
        {props.links.map((elem, idx) => (
          <h4 key={idx} className='font-semibold'>{elem}</h4>
        ))}
      </div>
    </div>
  )
}

export default Navbar
import React from 'react'

const Card = ({ user }) => {
  return (
    <div className='bg-yellow-50 m-3 p10 w-fit rounded'>
      <h1 className='text-3xl font-bold'>{user}</h1>
    </div>
  )
}

export default Card
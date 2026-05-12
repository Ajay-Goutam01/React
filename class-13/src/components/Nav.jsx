import React from 'react'
import {useContext } from 'react'
import { dataUserContext } from '../context/UserContext'
import { use } from 'react'

const Nav = () => {


const data = useContext(dataUserContext)
  return (
    <div className="bg-amber-600 w-full px-5 py-4 text-white text-lg font-semibold">
        {data.name} is {data.age} years old
    </div>
  )
}

export default Nav
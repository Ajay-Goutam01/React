import React, { createContext } from 'react'


 export const dataUserContext = createContext()

const UserContext = (props) => {


    const user ='Ajay'

  return (
   <dataUserContext.Provider value={{name:"Ajay" ,age:22}}>
    {props.children}
   </dataUserContext.Provider>
  )
}

export default UserContext

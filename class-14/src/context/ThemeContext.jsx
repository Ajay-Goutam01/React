import React, { useState } from 'react'
import { useContext } from 'react'
import { createContext } from 'react'

 export const ThemeContextData = createContext()

const ThemeContext = (e) => {

    const [theme, setTheme] = useState('yellow')
  return (
    <ThemeContextData.Provider value={[theme, setTheme]}>
      {e.children}
    </ThemeContextData.Provider>
  )
}

export default ThemeContext

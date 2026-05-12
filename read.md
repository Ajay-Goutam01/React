agar hame react me js ka koi code likhna ho to ham use function ke andr hi likhenge kyuki vhi better approach hai bahar bhi likh skte hai lekin likhenge nahi 

2. Agar ham koi sa variable define kr rhe hai to use access krne ke liye / ya print krne ke liye ham {} ke andr likhenge --

Example =
const App = () => {

  const age  = 18

  return (
    <div className='text-4xl text-red-900'>
      {age}
    </div>
  )
}

export default App


🔹 What is a Component in React?

React me component ek reusable UI block hota hai.
Matlab UI ko chhote-chhote parts me tod dete hain (like Navbar, Card, Button), aur unhe reuse karte hain.

👉 Simple words:
Component = function jo UI (HTML/JSX) return karti hai

🔹 Component Function (Functional Component)

React me component likhne ka sabse common tareeka hai function ke through.

✅ Example:
import React from 'react'

const Greeting = () => {
  return <h1>Hello Ajay 👋</h1>
}

export default Greeting
🔹 Use of Component
import React from 'react'
import Greeting from './Greeting'

const App = () => {
  return (
    <div>
      <Greeting />
      <Greeting />
    </div>
  )
}

export default App

👉 Ek hi component ko multiple baar use kar sakte ho (reusable).

🔹 Component with Props (Dynamic Data)
const Greeting = (props) => {
  return <h1>Hello {props.name}</h1>
}

Use:

<Greeting name="Ajay" />
<Greeting name="Rahul" />
🔥 Key Points (Short Note)
Component = UI ka reusable part
Function component = JS function jo JSX return kare
Props = data pass karne ke liye
Reusable + maintainable code



State managment = managing previous state ,current and next state of any element in the react 


CSR - client side rendering 




SSR - Server side rendering 


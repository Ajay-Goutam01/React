import React, { useState } from 'react'

const App = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [users, setUsers] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const newUser = { name, email }

    setUsers([...users, newUser])
    console.log([...users, newUser])

    setName('')
    setEmail('')
  }

  return (
    <div>

      <form onSubmit={submitHandler}>
        
        <input 
          type="text" 
          placeholder='Enter Name' 
          value={name} 
          required 
          onChange={(e) => setName(e.target.value)} 
        />
         
        <input 
          type="email" 
          placeholder='Enter email' 
          value={email} 
          required 
          onChange={(e) => setEmail(e.target.value)} 
        />

        <button type="submit">Submit</button>

      </form>

      <div className='contact-list'>
        
        {users.map((e, idx) => (
          <div key={idx} className='contact-Name'>
            <h1>{e.name}</h1>
            <p>{e.email}</p>
          </div>
        ))}

      </div>

    </div>
  )
}

export default App
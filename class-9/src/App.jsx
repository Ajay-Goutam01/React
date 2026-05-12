import axios from 'axios'
import React, { useState } from 'react'

const App = () => {

  const [allData, setAllData] = useState([])

  async function getData() {
    try {
      const response = await axios.get('https://picsum.photos/v2/list')
      setAllData(response.data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className='bg-black min-h-screen text-white p-5'>

      <button 
        onClick={getData} 
        className='border border-amber-300 px-4 py-2 rounded-xl bg-green-600 mb-5'
      >
        Get Data
      </button>

      {/* FLEX CONTAINER */}
      <div className='flex flex-wrap gap-5'>

        {allData.map((elem) => (
          
          <div 
            key={elem.id}
            className='bg-gray-900 rounded-xl overflow-hidden shadow-lg 
                       w-full sm:w-[48%] md:w-[31%] lg:w-[23%] 
                       hover:scale-105 transition'
          >

            {/* IMAGE */}
            <img 
              src={elem.download_url} 
              alt="" 
              className='w-full h-48 object-cover'
            />

            {/* TEXT */}
            <div className='p-3'>
              <h2 className='text-lg font-semibold'>
                {elem.author}
              </h2>
            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default App
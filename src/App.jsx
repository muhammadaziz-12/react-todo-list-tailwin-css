import React, { useState } from 'react'

function App() {
  let [data, setData] = useState([])
  let [input, setInput] = useState("")

  function qoshish() {
    if (input.trim() === ""){
      return   
    } 

    setData([
      ...data,
      { id: Date.now(), name: input, checked: false }
    ])

    setInput("")
  }

  function ochirish(id) {
    setData(data.filter((item) => item.id !== id))
  }

  function checkboxChange(id) {
    setData(
      data.map((item) => {
        if (item.id === id) {
          return { ...item, checked: !item.checked }
        }
        return item
      })
    )
  }

  return (
<div className='flex flex-col items-center justify-center min-h-screen gap-5 bg-[#F0FDF4]'>
  <div className="flex gap-2">
    <input
      className='bg-white text-[#166534] border border-[#BBF7D0] px-2 py-1 outline-none rounded-sm'
      value={input}
      type="text"
      placeholder='Vazifa yozing'
      onChange={(e) => setInput(e.target.value)}
    />

    <button
      className='border-[#15803D] px-3 py-1 rounded-sm bg-[#15803D] hover:bg-[#166534] text-white cursor-pointer'
      onClick={qoshish}
    >
      Add+
    </button>
  </div>

  <div className="flex flex-col gap-2">
    {
      data.map((item) => (
        <div className='w-[240px] min-h-[48px] flex items-center gap-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-3' key={item.id}>

          <input
            type="checkbox"
            className='accent-[#15803D]'
            checked={item.checked}
            onChange={() => checkboxChange(item.id)}
          />

          <h2 className={item.checked ? "line-through text-[#166534] flex-1" : ""}>
            {item.name}
          </h2>

          <button
            onClick={() => ochirish(item.id)}
            className='cursor-pointer bg-white text-[#166534] border border-[#166534] rounded-md px-3 py-2 hover:bg-red-600 hover:text-white'
          >
            Delete
          </button>

        </div>
      ))
    }
  </div>

</div>
  )
}

export default App
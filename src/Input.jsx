import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from './todoSlice'
import { Navigate, useNavigate } from 'react-router-dom'

const Input = () => {
    const navigate=useNavigate()
    const [input,setInput]=useState("")
  const dispatch=useDispatch()
  const handleClick=()=>{
     dispatch(addTask(input))
     navigate("/home")
  }
  return (
    
    <div>
      <input  type='text'
      value={input}
      onChange={(e)=>setInput(e.target.value)}
      
      />
      <button onClick={handleClick}>add</button>
    </div>
  )
}

export default Input
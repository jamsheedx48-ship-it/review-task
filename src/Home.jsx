import React from 'react'
import { useSelector } from 'react-redux'

const Home = () => {
  const data = useSelector((state) => state.todo)
  
  return (
    <div>
      {data.map((t) => (
        <h4 key={t.id}>{t.text}</h4>
        
      ))}
    </div>
  )
}

export default Home

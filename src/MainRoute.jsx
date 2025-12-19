import { Route, Routes } from 'react-router-dom'
import Input from './Input'
import Home from './Home'
const MainRoute = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Input/>}/>
            <Route path='/home' element={<Home/>}/>
        </Routes>
    </div>
  )
}

export default MainRoute
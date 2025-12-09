import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/home'
import { Route, Routes, useNavigate } from 'react-router'
import Register from './components/register.jsx'
import Login from './components/login.jsx'
import Dasboard from './components/dasboard.jsx'
import useauth from './authstore.js'
import Users from './components/users.jsx'




function App() {
  // const [count, setCount] = useState(0)
 let auth = useauth((state)=> state.user)
 
  return (
   <>
   {auth?
   <Routes>
        <Route path="/" element={<Dasboard />} />
        <Route path="/users" element={<Users/>} />
        {/* <Route path="/posts" element={<Postspage />} /> */}
        <Route path="*" element={<h2>404 not found</h2>} /> 
      
    </Routes>
  
  :
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
   
  </Routes>
  }
   
   </>
  )
}

export default App

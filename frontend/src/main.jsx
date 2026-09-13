import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import './css/index.css'
import Signup from './pages/Signup'
import Principal from './pages/Principal'
import Pix from './pages/pix/Pix'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Principal />}/>
        <Route path='pix' element={<Pix />} />
        <Route path='login' element={<Login />} />
        <Route path='signup' element={<Signup />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)

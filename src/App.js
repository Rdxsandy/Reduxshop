import React from 'react'
import { Navbar } from './componets/Navbar'
import { Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Cart } from './pages/Cart'

export const App = () => {
  return (
    <div>

    <div>
      <Navbar></Navbar>
    </div>

    <Routes>
      <Route path='/' element={<Home></Home>} ></Route>
      <Route path='/cart' element={<Cart></Cart>}></Route>
    </Routes>
    
    </div>
  )
}

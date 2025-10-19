import React from 'react'
import Todo from './pages/Todo'
import Login from './pages/Login'
import Register from './pages/Register'
import { Route, Routes } from 'react-router-dom'

function AppRouter() {
  return (
    <>
    <Routes> 
        
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/todo' element={<Todo/>}/>
    </Routes>
    </>
  )
}

export default AppRouter
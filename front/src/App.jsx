import { useState } from 'react'
import Register from './auth/register'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/appLayout'
import Login from './auth/login'
import Exemple from './exemple'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/*' element={<AppLayout />} />
        <Route path='/register' element={<Register />}/>
        <Route path='/login' element={<Login />}/>
      </Routes>
    </>
  )
}

export default App

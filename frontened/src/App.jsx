import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import  Authcontext  from './context/Authcontext'
import { Toaster } from 'react-hot-toast'
import Protectedroutes from './components/Protectedroutes'
const App = () => {
  return (
    <Authcontext>
      <BrowserRouter>
        <Toaster position='top-right'/>
        <Routes>
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Signup/>} />
          <Route path='/dashboard' element={
            <Protectedroutes>
              <Dashboard/>
            </Protectedroutes>
          } />
          <Route path='/' element={<Login/>} />
        </Routes>
      </BrowserRouter>
    </Authcontext>
  )
}

export default App
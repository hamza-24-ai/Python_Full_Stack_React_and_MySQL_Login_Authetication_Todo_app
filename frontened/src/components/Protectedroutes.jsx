import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Auth } from '../context/Authcontext'

const Protectedroutes = ({ children }) => {

  let navigate = useNavigate()
  const {isAuthenticated} = Auth()
  if(!isAuthenticated){
    return navigate('/login')
  }

  return children
}

export default Protectedroutes
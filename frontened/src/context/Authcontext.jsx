import { useContext , createContext, useState} from 'react'

let UseAuth = createContext()
const Authcontext = ({children}) => {

  let [token, setToken] = useState(
    localStorage.getItem('token') || null
  )

  const isAuthenticated = !!token   // true / False

  const Login = (newToken) =>{
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const Logout = () =>{
    localStorage.removeItem('token')
    setToken(null)
  }

  return (
    <UseAuth.Provider value={{token, isAuthenticated, Login, Logout}}>
      {children}
    </UseAuth.Provider>
  )
}

export function Auth(){
  return useContext(UseAuth)
}

export default Authcontext
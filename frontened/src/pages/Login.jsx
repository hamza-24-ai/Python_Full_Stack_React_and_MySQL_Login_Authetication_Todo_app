import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css';
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { login as loginAPI } from '../services/api'
import { Auth } from '../context/Authcontext'
import toast from 'react-hot-toast'

const Login = () => {

  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let [error, setError] = useState('')

  let { Login: login } = Auth()
  let navigate = useNavigate()

  let handlesubmit= async (e)=>{
    e.preventDefault()

    const result = await loginAPI(email,password)
    if (result.access_token){
      login(result.access_token)
      toast.success('Successfully Login')
      navigate('/dashboard')
    }
    else{
      setError(result.message)
      toast.error(result.message)
    }
    
  }

  
    // <div>
    //   <button onClick={()=> navigate('/dashboard')}>
    //     <h1 className='text-amber-600' >Dashboard pr agae brkhudaar</h1>
    //   </button>
    // </div>
    useEffect(()=>{
        AOS.init({
          offset: 200,
          duration: 600,
          easing: 'ease-in-sine',
          delay: 100,
        });
    
        AOS.refresh()
      },[])
      return (
        <div>
          <div className='w-full flex bg-linear-to-br from-emerald-600 via-green-500 to-lime-400 '>
    
            <div className=' w-1/2 m-10 flex flex-col justify-center items-center'
            data-aos='fade-right'>
              <div className="text-5xl font-extrabold tracking-tighter ">
                <span className="bg-linear-to-r from-emerald-700 to-lime-400 bg-clip-text text-transparent">
                Task
                </span>
                <span className="text-slate-800">Flow</span>
              </div>
              <div className='text-xl font-semibold text-yellow-400 mt-2'>
                <p>
                  Master your day, one task at a time.
                </p>
              </div>
            </div>
    
            <div data-aos="fade-left" className='bg-white/70 w-1/2 h-screen overflow-hidden text-center 
            flex flex-col justify-center items-center rounded-l-full 
            backdrop-blur-2xl shadow-3xl border-white shadow-[0_0_30px_7px_rgba(255,255,255,0.7)]'>
              <h1 className='text-3xl text-gray-700 font-bold p-2.5 decoration-yellow-400'> 
                <span className='text-yellow-500 underline decoration-gray-700 text-4xl' > Login </span> 
                YourSelf
              </h1>

              <form onSubmit={handlesubmit}
              className='mt-6 mb-6 w-3/4 bg-gray-100 border rounded-2xl p-4 border-none'>
              <div>
    
                <div className='flex gap-4 justify-between items-center mb-5'>
                  <label className='p-3 font-semibold text-gray-400'>Email :  </label>
                  <input type="email" placeholder='Enter Email...' 
                  className=' grow border-none bg-white h-10 p-3 rounded-xl 
                  focus:outline-none focus:right-2 focus:ring-blue-300' required
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}/>
                </div>
    
                <div className='flex gap-4 justify-between items-center mb-5'>
                  <label className='p-3 font-semibold text-gray-400'>Password :</label>
                  <input type="text" placeholder='Enter password...' 
                  className=' grow border-none bg-white h-10 p-3 rounded-xl 
                  focus:outline-none focus:right-2 focus:ring-blue-300' required
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <br className='text-black'/>
                <div className='flex gap-4 justify-center items-center mb-5'>
                  <button className='py-2.5 px-4 font-bold bg-blue-500 text-white rounded-xl 
                  hover:bg-amber-400 hover:scale-110 cursor-pointer duration-500 
                  flex gap-3' type='submit'>
                    Login <ArrowRight/>
                  </button>
                </div>
    
                <div>
                  <p className='font-semibold text-gray-500 text-md'>
                    If you don't have account...
                  </p>
                  <p className=' flex gap-4 justify-center items-center'>
                    Click to Sign Up
                    <Link to={'/register'}>
                      <button className='text-amber-600 font-bold underline 
                    cursor-pointer hover:scale-110 duration-500'
                    >
                       Here
                    </button>
                    </Link>
                  </p>
                </div>
              </div>
              </form>

            </div>
          </div>
        </div>
      )
    
}

export default Login
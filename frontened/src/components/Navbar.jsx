import React from 'react'
import {ArrowRight} from'lucide-react'
const Navbar = ({handleLogout}) => {
  return (
    <div className='flex justify-between py-4 px-8 bg-white/30 backdrop-blur-md shadow-md sticky top-0 
    z-50'>
      <div className='text-2xl font-extrabold tracking-tighter'>
        <span className='text-slate-800'>Task</span>
        <span className='text-yellow-400'>Flow</span>
      </div>
      <button onClick={handleLogout}
      className='py-3 px-6 font-bold bg-red-500 text-white hover:bg-red-600 hover:scale-110 
      duration-500 cursor-pointer rounded-full flex justify-center items-center'>
        LogOut <ArrowRight/>
      </button>
    </div>
  )
}

export default Navbar
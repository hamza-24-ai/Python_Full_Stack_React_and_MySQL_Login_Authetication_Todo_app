import React from 'react'

const Todoform = ({title, setTitle,descripton,setDescription,handlecreate}) => {
  return (
    <div className='w-full p-8 flex flex-col justify-center items-center bg-linear-to-r from-lime-300 to-lime-500'>
      <h2 className='text-2xl font-bold text-white mb-6'>
        Add Todo
      </h2>
      <form onSubmit={handlecreate}
      className='bg-white/70 backdrop-blur-md rounded-2xl p-6 flex flex-col gap-4'>
        
        <div className='flex flex-col gap-2'>
          <label className='font-semibold text-gray-600 '>
            Title
          </label>
          <input type="text" placeholder='Enter Title...'
          value={title}
          onChange={(e)=>setTitle(e.target.value)} required
          className='grow outline-none rounded-2xl p-3'/>
        </div>

        <div className='flex flex-col gap-2'>
          <label className='font-semibold text-gray-600'>
            Description
          </label>
          <textarea 
            type='text'
            placeholder='Todo description...'
            value={descripton}
            onChange={(e)=>setDescription(e.target.value)}
            rows={5}
            className='grow outline-none rounded-2xl p-3'
          />
        </div>

        <button type='submit'
        className='py-3 px-6 bg-green-500 text-white font-bold rounded-full 
        hover:bg-green-600 hover:scale-110 duration-500 cursor-pointer'>
          Todo +
        </button>
      </form>
    </div>
  )
}

export default Todoform
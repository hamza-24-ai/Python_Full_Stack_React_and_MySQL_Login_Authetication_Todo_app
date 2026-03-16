import React from 'react'

const Todocard = ({
  todo,
  handleDelete,
  handleComplete,
  handleEditStart,
  editid,
  edittitle,
  editdescription,
  setEdittitle,
  setEditdescription,
  handleEditSave,
  setEditid
}) => {
  return (
    <div className={`bg-white/70 backdrop-blur-md shadow-md rounded-2xl p-5 
    ${todo.is_completed ? 'opacity-70' : ''}`}>
      {/* edit Mode */}

      {
        editid == todo.id ? (
          <div className='flex flex-col gap-3 '>
            <input type="text" placeholder='title...'
            value={edittitle}
            onChange={(e)=>setEdittitle(e.target.value)} 
            required
            className='p-2 bg-white outline-none '/>

            <textarea type='text'
            placeholder='description...'
            required
            value={editdescription}
            onChange={(e)=>setEditdescription(e.target.value)}
            rows={5}
            className='p-2 rounded-xl bg-white'/>

            <div className='flex gap-5'>
              <button onClick={()=>handleEditSave(todo.id)}
              className='py-3 px-5 bg-green-500 text-white hover:bg-green-600 hover:scale-110 duration-500 cursor-pointer rounded-xl '>
                Save
              </button>

              <button onClick={()=>setEditid(null)}
              className='py-3 px-5 bg-red-500 text-white hover:bg-red-600 hover:scale-110 duration-500 cursor-pointer rounded-xl '>
                Cancel
              </button>

            </div>
          </div>
        ):
        (

        /* VIEW MODE */
        <div>
          <div className='flex justify-between items-start mb-2'>
            <h3 className={`text-lg font-bold text-gray-700 
            ${todo.is_completed ? 'line-through text-gray-400' : ''}`}>
              {todo.title}
            </h3>
            <input
              type='checkbox'
              checked={todo.is_completed}
              onChange={() => handleComplete(todo)}
              className='w-5 h-5 cursor-pointer accent-green-500'
            />
          </div>
          <p className={`text-gray-500 mb-4 
          ${todo.is_completed ? 'line-through' : ''}`}>
            {todo.description}
          </p>
          <div className='flex gap-3'>
            <button
              onClick={() => handleEditStart(todo)}
              className='py-2 px-4 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 hover:scale-105 duration-300 cursor-pointer'>
              Edit
            </button>
            <button
              onClick={() => handleDelete(todo.id)}
              className='py-2 px-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 hover:scale-105 duration-300 cursor-pointer'>
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Todocard
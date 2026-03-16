import {useState,useEffect} from 'react'
import { gettodos, createtodo, updatetodo, deletetodo } from '../services/api'
import toast from 'react-hot-toast'
import { Auth } from '../context/Authcontext'
import { useNavigate } from 'react-router-dom'
import Todoform from '../components/Todoform'
import Todocard from '../components/Todocard'
import Navbar from '../components/Navbar'

const Dashboard = () => {

  const {token,  Logout} = Auth()
  let navigate = useNavigate()

  // States
  let [todos, setTodos] = useState([])
  let [title, setTitle] = useState('')
  let [description, setDescription] = useState('')
  let [editid, setEditid] = useState(null)
  let [edittitle, setEdittitle] = useState('')
  let [editdescription, setEditdescription] = useState('')

  // fetch data
  useEffect(()=>{
    fetechtodo()
  },[])

  let fetechtodo = async()=>{
    const result = await gettodos(token)
    setTodos(result)
  }
  // Create Todo
  const handlecreate = async (e) =>{
    e.preventDefault()
    if (!title)
      return toast.error('Title must Required')
    await createtodo(token,title,description)
    toast.success('Todo created Successfully')
    setTitle('')
    setDescription('')
    fetechtodo()
  }

  // Delete Todo
  const handleDelete = async (id) =>{
    await deletetodo(token,id)
    toast.success('Todo Delete Successfully')
    fetechtodo()
  }

  // Complete work
  const handleComplete = async (todo) =>{
    await updatetodo(token,todo.id,{
      is_completed : !todo.is_completed
    })

    fetechtodo()
  }

  // Handle Edit 
  const handleEditStart = async (todo) =>{
    setEditid(todo.id)
    setEditdescription(todo.description)
    setEdittitle(todo.title)
  }
  
  const handleEditSave = async (id) =>{
    await updatetodo(token,id,{
      title : edittitle,
      description : editdescription
    })
    toast.success("Todo Updated Successfuly")
    setEditid(null)
    fetechtodo()
  }

  // Logout 
  const handleLogout = () =>{
    Logout()
    toast.success('Logout Successfully')
    navigate('/login')
  }

  return (
    <div className='min-h-screen bg-linear-to-br from bg-emerald-600 via-green-500 to-lime-400'>
      {/* Navbar */}
      <Navbar handleLogout={handleLogout}/>

      <div className='flex h-[calc(100vh-64px)]'>

        {/* left form data */}
        <div className='w-1/3 sticky top-0 h-[calc(100vh-64px)]'>
          <Todoform 
          title={title}
          setTitle={setTitle}
          descripton={description}
          setDescription={setDescription}
          handlecreate={handlecreate}
          />
        </div>
        {/* RIGHT — Todo Cards (2/3) */}
        <div className='w-2/3 p-8 overflow-y-auto'>
          <h2 className='text-2xl font-bold text-white mb-6'>My Todos</h2>

          {todos.length === 0 && (
            <p className='text-white/70 text-lg'>
              Koi todo nahi hai — pehla todo add karo!
            </p>
          )}

          <div className='flex flex-col gap-4'>
            {todos.map((todo) => (
              <Todocard
                key={todo.id}
                todo={todo}
                handleDelete={handleDelete}
                handleComplete={handleComplete}
                handleEditStart={handleEditStart}
                handleEditSave={handleEditSave}
                editid={editid}
                edittitle={edittitle}
                editdescription={editdescription}
                setEdittitle={setEdittitle}
                setEditdescription={setEditdescription}
                setEditid={setEditid}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard
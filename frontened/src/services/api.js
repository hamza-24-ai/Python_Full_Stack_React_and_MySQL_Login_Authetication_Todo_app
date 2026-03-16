// Flask URL
const BASE_URL = 'http://localhost:5000' 

// Auth

export const register = async (username,email,password)=>{
    const response = await fetch(`${BASE_URL}/register`, {
        method : 'POST',
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({username,email,password})
    })

    return response.json()
}

export const login = async (email,password) => {
    const response = await fetch(`${BASE_URL}/login`, {
        method : 'POST',
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({email,password})
    })

    return response.json()
}

// get todos

export const gettodos = async(token) =>{
    const response = await fetch(`${BASE_URL}/todos`, {
        method : 'GET',
        headers : {
            "Content-Type" : "application/json",
            "Authorization" : `Bearer ${token}`
        }
    })

    return response.json()
}

export const createtodo = async(token,title,description)=>{
    const response = await fetch(`${BASE_URL}/todos`,{
        method : 'POST',
        headers :{
            "Content-Type" : "application/json",
            "Authorization" : `Bearer ${token}`
        },
        body : JSON.stringify({title,description})
    })
}

export const updatetodo = async(token,id,data)=>{
    const response = await fetch(`${BASE_URL}/todos/${id}`,{
        method : 'PUT',
        headers : {
            "Content-Type" : "application/json",
            "Authorization" : `Bearer ${token}`
        },
        body : JSON.stringify(data)
    })

    return response.json()
}

export const deletetodo = async(token,id)=>{
    const response = await fetch(`${BASE_URL}/todos/${id}`,{
        method : "DELETE",
        headers : {
            "Content-Type" : "application/json",
            "Authorization" : `Bearer ${token}`
        }
    })

    return response.json()
}
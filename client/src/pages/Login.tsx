import React, { useContext } from 'react'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/userContext'

type Props = {}

const Login = (props: Props) => {

   const context = useContext(UserContext);

    if(!context) {
        throw new Error("Dashboard must be used inside a UserContextProvider LUL")
    }
    const { setUser } = context;

  const navigate = useNavigate();

  const [data, setData] = useState({
          email: '',
          password: ''
      })

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const {email, password} = data;

    try {
      const { data } = await axios.post('/login', {
        email,
        password
      })
      if(data.error) {
        toast.error(data.error)
      } else {
        setUser(data)
        setData({
          email: '',
          password: ''
        })
        toast.success('Login successful')
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error)
    }

  }

  
  return (
    <div>
      <form onSubmit={handleLogin}>

        <label>Email</label>
        <input type='email' placeholder='enter email...' value={data.email} onChange={(e) => setData({ ...data, email: e.target.value})}  /><br />
        <label>Password</label>
        <input type='password' placeholder='enter password...' value={data.password} onChange={(e) => setData({ ...data, password: e.target.value})}  /><br />
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Login
import './App.css'
import { Routes, Route, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login';
import axios from 'axios';
import { UserContextProvider } from './context/userContext'
import Dashboard from './pages/Dashboard'
import { PrivateRoute } from './routes/PrivateRoute'


axios.defaults.baseURL = 'http://localhost:8000';
axios.defaults.withCredentials = true;

function App() {


  return (
    <UserContextProvider>
      <Navbar />
      <Toaster position='bottom-right' toastOptions={{duration: 2000}}/>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        {/* <PrivateRoute></PrivateRoute> */}
        <Route element={<PrivateRoute><Outlet /></PrivateRoute>}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>


      </Routes>
    </UserContextProvider>
  )
}

export default App

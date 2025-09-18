import { useContext } from "react";
import { Link } from "react-router-dom"
import { UserContext } from "../context/userContext";

const Navbar = () => {

  const context = useContext(UserContext);
  
  if(!context) {
      throw new Error("Dashboard must be used inside a UserContextProvider LUL")
  }

    const { user } = context;
  return (
    <nav>
      {user 
        ? (
          <>
            <Link to='/'>Home</Link>
            <Link to='/dashboard'>Dashboard</Link>
          </>
        )
        : (
          <>
            <Link to='/register'>Register</Link>
            <Link to='/login'>Login</Link>
          </>
        ) 
        }
    </nav>
  )
}

export default Navbar
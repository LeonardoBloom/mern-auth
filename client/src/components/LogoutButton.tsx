import { useContext } from "react";
import { UserContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";

const LogoutButton = () => {
    const navigate = useNavigate();
    const context = useContext(UserContext);
    if (!context ) {
        throw new Error("No user context")
    }
    const { logout } = context;

    const handleLogout = () => {
        logout();
        navigate("/login");
    }


    return (
        <button onClick={handleLogout} className="btn-logout">
            Logout HERE
        </button>
    )
}

export default LogoutButton;
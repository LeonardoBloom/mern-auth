import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/userContext";
import LogoutButton from "../components/LogoutButton";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

    const navigate = useNavigate();

    const context = useContext(UserContext);

    if(!context) {
        throw new Error("Dashboard must be used inside a UserContextProvider LUL")
    }
    const { user, loading } = context;

     if (loading) return <div>Loading...</div>; // <-- wait until user loaded
    
    return (
        <div>
            <h1>Dashboard</h1>
            {!!user && (<h2> Hello {user.name}</h2>)}
            <LogoutButton />
        </div>
    )
}
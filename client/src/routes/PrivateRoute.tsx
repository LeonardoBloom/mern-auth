import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/userContext";

export function PrivateRoute({ children }: { children: ReactNode }) {

    const context = useContext(UserContext);
    if (!context) {
        throw new Error("Must be inside UserProvider");
    }
    const { user, loading } = context;

    if (loading) return <div>Loading...</div>;

    return user ? children : <Navigate to="/login" replace />;
}

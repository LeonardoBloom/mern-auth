import axios from 'axios';
import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import toast from 'react-hot-toast';

interface Props {
    children: ReactNode;
}

interface User {
    name: string;
    email: string;
    // other fields
}

type UserContextType = {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    logout: () => void;
    loading: boolean;
}

export const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserContextProvider( {children} : Props ) {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
      try {
        const res = await axios.get("/userProfile", { withCredentials: true });
        setUser(res.data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false); // <-- done loading
      }
    };
    fetchUser();
        
    }, []);

    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user))
        }
    })

    const logout = async () => {
        await axios.post("/logout", {}, { withCredentials: true })
                .then(() => setUser(null))
        
    }

    return (
        <UserContext.Provider value={{user, setUser, logout, loading}}>
            {children}
        </UserContext.Provider>
    )
    
}
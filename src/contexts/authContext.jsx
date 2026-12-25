import { createContext, useState, useEffect } from "react";
const AuthContext = createContext();
import LoadingScreen from "../components/loading";
import { useNavigate } from "react-router-dom";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getMe = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/me`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const userData = await response.json();
      if (response.status === 401) {
        
        navigate("/login");
        setLoading(false)
      }
      setUser(userData);
      setLoading(false);
    } catch (err) {
      console.error("auth error", err);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <AuthContext.Provider value={{ user, setUser, getMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };

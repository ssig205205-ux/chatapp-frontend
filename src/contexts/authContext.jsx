import { createContext, useState, useEffect } from "react";
const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState([]);

  const getMe = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/me", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const userData = await response.json();
      setUser(userData);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  console.log("AuthProvider user:", user); // Log the user state
  return (
    <AuthContext.Provider value={{ user, setUser ,getMe}}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };

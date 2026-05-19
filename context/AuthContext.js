"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const router = useRouter();

  // Load user from localStorage
   useEffect(() => {
    const storedUser = localStorage.getItem("user");
     console.log("STORED USER =", storedUser);
    if (
      storedUser &&
      storedUser !== "undefined"
    ) {
      setUser(JSON.parse(storedUser));
    }

   }, []);

  // LOGIN
    const login = async (Email, Password) => {

    try {
      const res = await axios.get(
        `/api/login?Email=${Email}&Password=${Password}`
      );
      console.log("USER FROM API =", res.data.user);

      if (res.data.success) {

        // Save user in state
        setUser(res.data.user);

        // Save in localStorage
         localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        router.push("/home");

      } else {
        alert("Invalid Credentials");
      }

    } catch (error) {

      console.log(error);
      alert("Login Failed");

    }
  };

  // LOGOUT
  const logout = () => {

    setUser(null);

    localStorage.removeItem("user");

    router.push("/login");

  };

  return (

    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>

  );
};

// Custom Hook
export const useAuth = () => useContext(AuthContext);
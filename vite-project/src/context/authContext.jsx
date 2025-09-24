import { createContext, useEffect, useState } from "react";
import { API } from "../lib/axios";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const login = async (input) => {
    const res = await API.post("/auth/login", input);
    localStorage.setItem("token", JSON.stringify(res.data.token));
    setCurrentUser(res.data.user.username);
  };

  const logout = async () => {
    const res = await API.post("/auth/logout");
    localStorage.removeItem("token", JSON.stringify(res.data.token));
    setCurrentUser(null);
  };

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(currentUser));
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

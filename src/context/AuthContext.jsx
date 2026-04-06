import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    async function fetchMe() {
      if (!token) return;

      try {
        const response = await api.get("/me");
        setUser(response.data);
      } catch (error) {
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
      }
    }

    fetchMe();
  }, [token]);

  async function login(email, password) {
    const response = await api.post("/login", { email, password });

    setToken(response.data.token);
    setUser(response.data.user);
    localStorage.setItem("token", response.data.token);
  }

  async function logout() {
    await api.post("/logout");

    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {

  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // auto login on refresh
  useEffect(() => {

    const savedToken = localStorage.getItem("token");

    if (!savedToken) {
      setLoading(false);
      return;
    }

    setToken(savedToken);

    API.get("/auth/me")
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        setToken(null);
      })
      .finally(() => {
        setLoading(false);
      });

  }, []);

  const login = async (token: string) => {

  localStorage.setItem("token", token);
  setToken(token);

  const res = await API.get("/auth/me");
  setUser(res.data);
};

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, user, login, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));
  const [loading, setLoading] = useState(false);
  async function login(email, password) {
    setLoading(true);
    try { const { data } = await api.post("/auth/login", { email, password }); localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); setUser(data.user); return { ok: true }; }
    catch (e) { return { ok: false, message: e.response?.data?.message || "Login failed" }; }
    finally { setLoading(false); }
  }
  async function register(payload) {
    setLoading(true);
    try { const { data } = await api.post("/auth/register", payload); localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); setUser(data.user); return { ok: true }; }
    catch (e) { return { ok: false, message: e.response?.data?.message || "Registration failed" }; }
    finally { setLoading(false); }
  }
  function logout() { localStorage.removeItem("token"); localStorage.removeItem("user"); setUser(null); }
  return <AuthContext.Provider value={{ user, login, register, logout, loading }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);

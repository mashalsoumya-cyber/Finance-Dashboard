import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";
import ImportData from "./pages/ImportData";
import Layout from "./components/Layout";

function PrivateRoute({ children }) { const { user } = useAuth(); return user ? children : <Navigate to="/login" />; }
export default function App() {
  return <AuthProvider><Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
      <Route index element={<Dashboard />} />
      <Route path="transactions" element={<Transactions />} />
      <Route path="budgets" element={<Budgets />} />
      <Route path="import" element={<ImportData />} />
    </Route>
  </Routes></AuthProvider>;
}

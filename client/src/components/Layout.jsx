import { NavLink, Outlet } from "react-router-dom";
import { BarChart3, CreditCard, Home, Upload, Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext";
const links = [ ["/", "Dashboard", Home], ["/transactions", "Transactions", CreditCard], ["/budgets", "Budgets", Wallet], ["/import", "Import", Upload] ];
export default function Layout(){ const { user, logout } = useAuth(); return <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#1d4ed8,transparent_28%),#020617]">
  <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-800 bg-slate-950/70 p-6 backdrop-blur lg:block">
    <div className="flex items-center gap-3"><div className="rounded-2xl bg-blue-600 p-3"><BarChart3 /></div><div><h1 className="text-xl font-bold">Smart Expense</h1><p className="text-sm text-slate-400">FinTech Dashboard</p></div></div>
    <nav className="mt-10 space-y-2">{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`flex items-center gap-3 rounded-2xl px-4 py-3 ${isActive?"bg-blue-600 text-white":"text-slate-300 hover:bg-slate-800"}`}><Icon size={19}/>{label}</NavLink>)}</nav>
    <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-slate-900 p-4"><p className="text-sm text-slate-400">Logged in as</p><p className="font-semibold">{user?.name}</p><button onClick={logout} className="mt-3 w-full rounded-xl bg-rose-600 px-3 py-2 text-sm font-semibold">Logout</button></div>
  </aside>
  <main className="lg:ml-72"><div className="mx-auto max-w-7xl p-4 sm:p-8"><Outlet /></div></main>
</div> }

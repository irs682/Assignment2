import React from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { UseAuth } from '../context/AuthContext'


export default function AdminLayout() {
const nav = useNavigate()
const { authed, logout } = UseAuth()


if (!authed) {
nav('/admin/login')
}


return (
<div className="min-h-screen grid grid-cols-[240px,1fr]">
<aside className="bg-white border-r p-4 space-y-2">
<div className="flex items-center gap-2 mb-4">
<div className="w-9 h-9 rounded-xl bg-slate-900 text-white grid place-content-center font-bold">A</div>
<div>
<div className="font-semibold">Admin</div>
<div className="text-xs text-slate-500 -mt-0.5">UIMS Control</div>
</div>
</div>
<nav className="grid gap-1">
<Link to="/admin" className="px-3 py-2 rounded-lg hover:bg-slate-50 border">Dashboard</Link>
<Link to="/admin/prospectus" className="px-3 py-2 rounded-lg hover:bg-slate-50 border">Prospectus</Link>
<Link to="/admin/logs" className="px-3 py-2 rounded-lg hover:bg-slate-50 border">Logs</Link>
<button onClick={() => { logout(); nav('/admin/login') }} className="px-3 py-2 rounded-lg hover:bg-slate-50 border text-left">Logout</button>
</nav>
</aside>
<main className="p-6">
<Outlet />
</main>
</div>
)
}
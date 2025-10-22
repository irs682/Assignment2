import React from 'react'
import { Outlet, Link } from 'react-router-dom'


export default function StudentLayout() {
return (
<div className="min-h-screen grid grid-rows-[auto,1fr]">
<header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
<div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
<Link to="/" className="flex items-center gap-2">
<div className="w-9 h-9 rounded-xl bg-slate-900 text-white grid place-content-center font-bold">U</div>
<div>
<div className="font-semibold leading-5">UIMS Chatbot</div>
<div className="text-xs text-slate-500 -mt-0.5">AI admissions assistant</div>
</div>
</Link>
<nav className="ml-auto flex items-center gap-2">
<Link to="/chat" className="text-sm px-3 py-1.5 rounded-lg border hover:bg-slate-50">Chat</Link>
<Link to="/admin/login" className="text-sm px-3 py-1.5 rounded-lg border">Admin</Link>
</nav>
</div>
</header>
<main className="max-w-3xl mx-auto w-full p-4">
<Outlet />
</main>
</div>
)
}
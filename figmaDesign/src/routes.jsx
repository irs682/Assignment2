import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import StudentLayout from './layout/StudentLayout'
import AdminLayout from './layout/AdminLayout'
import Chatbot from './pages/student/Chatbot'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import ManageProspectus from './pages/admin/ManageProspectus'
import Logs from './pages/admin/Logs'
import { AuthProvider } from './context/AuthContext'
import { ChatbotProvider } from './context/ChatbotContext'


export default function AppRoutes() {
return (
<AuthProvider>
<ChatbotProvider>
<Routes>
{/* Student */}
<Route element={<StudentLayout />}>
<Route path="/" element={<Navigate to="/chat" replace />} />
<Route path="/chat" element={<Chatbot />} />
</Route>


{/* Admin */}
<Route path="/admin/login" element={<Login />} />
<Route element={<AdminLayout />}>
<Route path="/admin" element={<Dashboard />} />
<Route path="/admin/prospectus" element={<ManageProspectus />} />
<Route path="/admin/logs" element={<Logs />} />
</Route>


{/* Fallback */}
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</ChatbotProvider>
</AuthProvider>
)
}
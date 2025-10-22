import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/UI/Card'
import Input from '../../components/UI/Input'
import Button from '../../components/UI/Button'
import { UseAuth } from '../../context/AuthContext'


export default function Login() {
const nav = useNavigate()
const { authed, login } = UseAuth()
const [email, setEmail] = useState('admin@uims.edu')
const [password, setPassword] = useState('admin123')
const [error, setError] = useState('')
const [loading, setLoading] = useState(false)


const submit = async (e) => {
e.preventDefault()
setError('')
setLoading(true)
try {
await login(email, password)
nav('/admin')
} catch (err) {
setError(err.message || 'Login failed')
} finally {
setLoading(false)
}
}


if (authed) nav('/admin')


return (
<div className="min-h-screen grid place-content-center p-6">
<div className="w-[380px] max-w-full">
<Card title="Admin Login">
<form onSubmit={submit} className="space-y-3">
<div>
<label className="text-sm text-slate-600">Email</label>
<Input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
</div>
<div>
<label className="text-sm text-slate-600">Password</label>
<Input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
</div>
{error && <div className="text-sm text-red-600">{error}</div>}
<Button type="submit" disabled={loading} className="w-full">{loading ? 'Signing in…' : 'Sign in'}</Button>
</form>
</Card>
</div>
</div>
)
}
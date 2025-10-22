import React, { createContext, useContext, useMemo, useState } from 'react'
import { adminService } from '../services/adminService'


const AuthCtx = createContext(null)


export function AuthProvider({ children }) {
const [authed, setAuthed] = useState(adminService.isAuthed())


const value = useMemo(() => ({
authed,
async login(email, password) {
const res = await adminService.login(email, password)
setAuthed(true)
return res
},
logout() {
adminService.logout()
setAuthed(false)
}
}), [authed])


return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}


export const UseAuth = () => useContext(AuthCtx)
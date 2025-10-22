import { STORAGE_KEYS, ADMIN_USER } from '../utils/constants'


const get = (k, def) => JSON.parse(localStorage.getItem(k) || JSON.stringify(def))
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v))


export const adminService = {
login: async (email, password) => {
await new Promise(r => setTimeout(r, 350))
if (email === ADMIN_USER.email && password === ADMIN_USER.password) {
const token = 'demo-token-' + Date.now()
localStorage.setItem(STORAGE_KEYS.TOKEN, token)
return { token }
}
throw new Error('Invalid credentials')
},
logout: () => localStorage.removeItem(STORAGE_KEYS.TOKEN),
isAuthed: () => !!localStorage.getItem(STORAGE_KEYS.TOKEN),


listProspectus: async () => {
await new Promise(r => setTimeout(r, 200))
return get(STORAGE_KEYS.PROSPECTUS, [])
},
addProspectus: async (meta) => {
await new Promise(r => setTimeout(r, 250))
const list = get(STORAGE_KEYS.PROSPECTUS, [])
const id = (list.at(-1)?.id || 0) + 1
const row = { id, uploadedAt: new Date().toISOString(), ...meta }
set(STORAGE_KEYS.PROSPECTUS, [...list, row])
return row
},
removeProspectus: async (id) => {
await new Promise(r => setTimeout(r, 200))
const list = get(STORAGE_KEYS.PROSPECTUS, [])
set(STORAGE_KEYS.PROSPECTUS, list.filter(x => x.id !== id))
},


listLogs: async () => {
await new Promise(r => setTimeout(r, 150))
return get(STORAGE_KEYS.LOGS, [])
},
pushLog: async (entry) => {
const logs = get(STORAGE_KEYS.LOGS, [])
const id = (logs.at(-1)?.id || 0) + 1
const row = { id, time: new Date().toISOString(), ...entry }
set(STORAGE_KEYS.LOGS, [...logs, row])
return row
},
}
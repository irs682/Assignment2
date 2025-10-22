import React, { createContext, useContext, useState } from 'react'
import { chatbotService } from '../services/chatbotService'


const ChatCtx = createContext(null)


export function ChatbotProvider({ children }) {
const [messages, setMessages] = useState([
{ who: 'bot', text: "Assalamualaikum! I'm your UIMS admissions assistant. How can I help?" }
])


const ask = async (text) => {
setMessages(m => [...m, { who: 'user', text }])
const reply = await chatbotService.ask(text)
setMessages(m => [...m, { who: 'bot', text: reply }])
}


return (
<ChatCtx.Provider value={{ messages, ask }}>
{children}
</ChatCtx.Provider>
)
}


export const UseChat = () => useContext(ChatCtx)
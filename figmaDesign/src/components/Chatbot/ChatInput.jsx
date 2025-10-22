// src/pages/student/ChatInterface.jsx
import React, { useState, useEffect, useRef } from 'react';

export default function ChatInterface() {
  const [chats, setChats] = useState([
    { id: '1', title: 'Fee Structure Query', lastMessage: 'What is the fee for BS CS?', timestamp: '2 hours ago' },
    { id: '2', title: 'Admission Information', lastMessage: 'What are the admission deadlines?', timestamp: '1 day ago' },
    { id: '3', title: 'Program Eligibility', lastMessage: 'Eligibility for BS AI?', timestamp: '3 days ago' },
  ]);

  const [activeChat, setActiveChat] = useState('1');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // ---- Helpers
  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const updateSidebarPreview = (text) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat ? { ...c, lastMessage: text, timestamp: nowTime() } : c
      )
    );
  };

  const getBotResponse = (message) => {
    const lower = message.toLowerCase();
    if (lower.includes('fee') || lower.includes('bs cs')) {
      return 'For BS Computer Science programs, Semester-1 fee is typically 85k–95k PKR (demo). Please check official notice for exact figures.';
    } else if (lower.includes('deadline') || lower.includes('admission')) {
      return 'Fall intake deadlines (demo): Entry Test registration by Aug 05, fee submission by Sep 02.';
    } else if (lower.includes('eligibility') || lower.includes('bs ai')) {
      return 'Eligibility for BS AI (demo): Minimum 60% in Intermediate/F.Sc with Mathematics. Entry test is mandatory.';
    } else if (lower.includes('program') || lower.includes('offered')) {
      return 'Programs offered (demo): BS CS, BS AI, Data Science, Software Engineering, Cybersecurity.';
    }
    return `You asked: "${message}". I can help with fees, eligibility, deadlines, and programs. What exactly do you need?`;
  };

  // ---- Effects
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = '0px';
    const h = Math.min(el.scrollHeight, 160);
    el.style.height = `${Math.max(h, 56)}px`;
  }, [inputMessage]);

  // ---- Actions
  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Chat',
      lastMessage: 'Start a new conversation...',
      timestamp: 'Just now',
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChat(newChat.id);
    setMessages([]);
    setInputMessage('');
  };

  const deleteChat = (chatId, e) => {
    e.stopPropagation();
    setChats((prev) => {
      const filtered = prev.filter((chat) => chat.id !== chatId);
      if (activeChat === chatId) setActiveChat(filtered[0]?.id || '');
      return filtered;
    });
  };

  const sendMessage = () => {
    const text = inputMessage.trim();
    if (!text || !activeChat) return;

    const userMessage = {
      id: Date.now().toString(),
      who: 'user',
      text,
      timestamp: nowTime(),
    };
    setMessages((prev) => [...prev, userMessage]);
    updateSidebarPreview(text);
    setInputMessage('');

    // Simulated bot response
    setTimeout(() => {
      const botMessage = {
        id: (Date.now() + 1).toString(),
        who: 'bot',
        text: getBotResponse(text),
        timestamp: nowTime(),
      };
      setMessages((prev) => [...prev, botMessage]);
      updateSidebarPreview(botMessage.text);
    }, 650);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-64 sm:w-72 bg-gray-50 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={createNewChat}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl
                       bg-gradient-to-r from-blue-600 to-indigo-600 text-white
                       shadow-sm hover:shadow-md hover:from-blue-700 hover:to-indigo-700
                       transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {chats.map((chat) => {
              const active = activeChat === chat.id;
              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`group p-3 mb-1 rounded-xl cursor-pointer transition-all duration-150
                              border ${active ? 'bg-blue-50 border-blue-200' : 'bg-white hover:bg-gray-100 border-transparent'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${active ? 'bg-blue-500' : 'bg-gray-300'} transition-colors`} />
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {chat.title}
                        </h3>
                      </div>
                      <p className="text-[12px] text-gray-500 mt-1 truncate">{chat.lastMessage}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{chat.timestamp}</p>
                    </div>

                    <button
                      onClick={(e) => deleteChat(chat.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg
                                 text-gray-400 hover:text-red-500 hover:bg-red-50
                                 transition-all"
                      title="Delete chat"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-white">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <div className="w-full px-4 sm:px-6 py-4">
            <div className="space-y-6">
              {messages.map((message) => {
                const isUser = message.who === 'user';
                return (
                  <div key={message.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed
                                  transition-all duration-150
                                  ${isUser
                                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm hover:shadow-md'
                                    : 'bg-gray-100 text-gray-800 border border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                  }`}
                    >
                      <div className="whitespace-pre-wrap">{message.text}</div>
                      <div className={`text-xs mt-2 ${isUser ? 'text-blue-200' : 'text-gray-500'}`}>
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>

        {/* Input Bar */}
        <div className="border-t border-gray-200 bg-white py-4">
          <div className="w-full px-4 sm:px-6">
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your question…"
                rows={1}
                className="w-full px-4 py-3 pr-14 rounded-xl bg-white text-gray-900
                           border border-gray-300 focus:outline-none focus:border-blue-500
                           focus:ring-2 focus:ring-blue-200 resize-none placeholder-gray-400
                           transition-all"
                style={{ minHeight: '56px', maxHeight: '160px', lineHeight: '22px' }}
              />

              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim()}
                title="Send"
                className={`absolute right-2.5 bottom-2.5 h-10 w-10 grid place-items-center rounded-xl
                            transition-all duration-150
                            ${inputMessage.trim()
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-md hover:scale-105'
                              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12l14-7-7 14-2-5-5-2z" />
                </svg>
              </button>
            </div>

            {/* Tiny hint under input */}
            <div className="mt-2 text-[11px] text-gray-400">
              Press <kbd className="px-1 py-0.5 border rounded">Enter</kbd> to send • <kbd className="px-1 py-0.5 border rounded">Shift</kbd> + <kbd className="px-1 py-0.5 border rounded">Enter</kbd> for a new line
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

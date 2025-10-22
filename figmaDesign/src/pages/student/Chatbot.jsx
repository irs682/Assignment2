import React from "react";
import Card from "../../components/UI/Card";
import ChatInput from "../../components/Chatbot/ChatInput";
import { UseChat } from "../../context/ChatbotContext";

export default function Chatbot() {
  const { messages, ask } = UseChat();

  return (
    <div className="space-y-4">
      <Card title="Ask Admissions">
        {/* Messages Section */}
        <div className="space-y-3 mb-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.who === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  m.who === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-800 border border-gray-200"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Single Input Field */}
        <ChatInput onSend={ask} />
      </Card>
    </div>
  );
}

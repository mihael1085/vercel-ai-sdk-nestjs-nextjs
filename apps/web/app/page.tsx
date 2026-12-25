'use client'

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";


export default function Home() {
  const [selectedModel, setSelectedModel] = useState(
    "google/gemini-2.5-flash-lite"
  );
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  })
  const [input, setInput] = useState("");

  return (
  <div className="flex flex-col h-screen max-w-3xl mx-auto p-4">
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-400 mb-2" htmlFor="model-input">
        Model
      </label>
      <input
        id="model-input"
        type="text"
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
        className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
      />
    </div>
    <div>
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {
          messages.length === 0 && (
            <div className="text-gray-400 text-center mt-8">
              Start a conversation with the model
            </div>
          )}
          {
            messages.map((message) => (
              <div id={message.id} key={message.id} className={`flex ${message.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] rounded-lg px-4 py-2 ${
                  message.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-100'
                }`}>
                  <div className="text-xs font-semibold mb-1 opacity-70">
                    {message.role === 'user' ? 'You' : 'Agent'}
                  </div>
                  <div className="space-y-3">
                    {message.parts.map((part, index) => {
                      if (part.type === 'text') {
                        return (
                          <div key={index} className="whitespace-pre-wrap">{part.text}</div>
                        )
                      }
                      return null
                    })}
                    </div>   
                </div>
              </div>
            ))
          }
          {
            status !== 'ready' && (
              <div className="flex justify-start">
                <div className="bg-gray-800 text-gray-100">
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms"}}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms"}}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms"}}
                    ></div>
                  </div>
                </div>
              </div>
            )
          }

          <form onSubmit={
            (e) => {
              e.preventDefault()
              if (input.trim()) {
                sendMessage(
                  { text: input },
                  { body: { model: selectedModel } }
                )
                setInput("")
              }
            }
          }
          className="flex gap-2">
            <input
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
            <button
              type="submit"
              disabled={status !== 'ready' || !input.trim()}
              className="px-6 py-2 bg-blue-600 text-white "
            >
              SEND
            </button>
          </form>
      </div>
    </div>
  </div>
);
}
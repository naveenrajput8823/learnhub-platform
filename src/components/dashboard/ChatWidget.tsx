
"use client";

import { useState } from "react";
import {
  Bot,
  MessageCircle,
  Send,
  X,
  Sparkles,
  User,
  Minus,
} from "lucide-react";

interface ChatMessage {
  id: number;
  text: string;
  sender: "user" | "assistant";
  time: string;
}

const suggestions = [
  "How can I improve my Java skills?",
  "Explain Spring Boot REST APIs",
  "What should I learn next?",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);


  const sendMessage = (text: string) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage) return;

const userMessage: ChatMessage = {
  id: messages.length + 1,
  text: trimmedMessage,
  sender: "user",
  time: "Just now",
};

    setMessages((previous) => [...previous, userMessage]);
    setMessage("");
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="mb-4 flex h-[min(540px,calc(100dvh-150px))] w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15 sm:h-[520px] sm:w-[380px]">

          <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 via-blue-700 to-blue-600 p-4 text-white">
            <div className="pointer-events-none absolute -right-8 -top-12 h-32 w-32 rounded-full border border-white/10" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/15">
                  <Bot size={24} />
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold">LearnHub Assistant</h3>
                    <Sparkles size={14} className="text-yellow-300" />
                  </div>

                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <p className="text-xs text-blue-100">
                      Learning companion
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/80 p-4">
            <div className="flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <Bot size={17} />
              </div>

              <div className="max-w-[85%]">
                <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 shadow-sm">
                  <p className="text-sm leading-6 text-slate-700">
                    Hello! 👋 Welcome to LearnHub. How can I help you with
                    your learning journey today?
                  </p>
                </div>

                <p className="mt-1 px-1 text-[10px] text-slate-400">
                  Learning Assistant
                </p>
              </div>
            </div>

            {messages.length === 0 && (
              <div className="pl-10">
                <p className="mb-2 text-xs font-semibold text-slate-500">
                  Suggested questions
                </p>

                <div className="flex flex-col items-start gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => sendMessage(suggestion)}
                      className="rounded-xl border border-indigo-100 bg-white px-3 py-2 text-left text-xs font-medium text-indigo-600 transition hover:border-indigo-300 hover:bg-indigo-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex items-start gap-2.5 ${
                  item.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {item.sender === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                    <Bot size={17} />
                  </div>
                )}

                <div className="max-w-[82%]">
                  <div
                    className={`rounded-2xl p-3 shadow-sm ${
                      item.sender === "user"
                        ? "rounded-tr-sm bg-indigo-600 text-white"
                        : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <p className="break-words text-sm leading-6">
                      {item.text}
                    </p>
                  </div>

                  <p
                    className={`mt-1 text-[10px] text-slate-400 ${
                      item.sender === "user" ? "text-right" : ""
                    }`}
                  >
                    {item.time}
                  </p>
                </div>

                {item.sender === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(message);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask your question..."
              aria-label="Type your message"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />

            <button
              type="submit"
              disabled={!message.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="bg-white pb-2 text-center">
            <p className="text-[10px] text-slate-400">
              Powered by LearnHub
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen ? "Close learning assistant" : "Open learning assistant"
        }
        aria-expanded={isOpen}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-xl shadow-indigo-300/40 transition duration-300 hover:scale-105 hover:shadow-indigo-400/50"
      >
        {isOpen ? <Minus size={25} /> : <MessageCircle size={25} />}
      </button>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import {
  INITIAL_BOT_MESSAGE,
  answerIshvarQuestion,
  BotMessage,
} from "@/lib/chatbotKnowledge";

interface ChatBotProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function ChatBot({ isOpen, setIsOpen }: ChatBotProps) {
  const [messages, setMessages] = useState<BotMessage[]>([INITIAL_BOT_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setTimeout(() => {
        inputRef.current?.focus();
        scrollToBottom();
      }, 100);
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isTyping) return;

    const userMessage: BotMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponseData = answerIshvarQuestion(query);

      const botReply: BotMessage = {
        id: "bot-" + Date.now(),
        sender: "bot",
        text: botResponseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        quickPrompts: botResponseData.quickPrompts,
        actionLink: botResponseData.actionLink,
      };

      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 400);
  };

  const handleReset = () => {
    setMessages([INITIAL_BOT_MESSAGE]);
  };

  const renderFormattedMessage = (content: string) => {
    const lines = content.split("\n");
    return (
      <div className="space-y-1.5 text-xs sm:text-sm">
        {lines.map((line, idx) => {
          if (!line.trim()) return <div key={idx} className="h-1.5" />;

          const parts = line.split(/(\*\*.*?\*\*)/g);

          return (
            <p key={idx} className="leading-relaxed">
              {parts.map((part, pIdx) => {
                if (part.startsWith("**") && part.endsWith("**")) {
                  return (
                    <strong key={pIdx} className="text-white font-bold">
                      {part.slice(2, -2)}
                    </strong>
                  );
                }
                return <span key={pIdx}>{part}</span>;
              })}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed bottom-4 sm:bottom-5 right-3.5 sm:right-5 z-50 flex flex-col items-end">
      {/* Floating Chat Launcher Button (Red Accent) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-semibold shadow-xl shadow-red-600/35 hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
            )}
          </div>
          <span className="text-xs font-bold font-mono tracking-tight">Chat with Ishvar AI</span>
          <Sparkles className="w-4 h-4 text-red-200" />
        </button>
      )}

      {/* Floating Chatbot Modal Window */}
      {isOpen && (
        <div className="w-[calc(100vw-24px)] max-w-[400px] h-[520px] max-h-[82vh] rounded-3xl bg-[#08070e] border border-red-600/40 shadow-2xl shadow-red-600/25 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Modal Header */}
          <div className="p-3.5 sm:p-4 bg-gradient-to-r from-red-600 to-rose-600 text-white flex items-center justify-between shadow-md shrink-0">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-950 border border-red-400 p-0.5 overflow-hidden flex items-center justify-center shrink-0">
                <img src="/ishvar_photo.jpg" alt="Ishvar AI" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs sm:text-sm font-bold leading-none">Ishvar AI Assistant</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <span className="text-[9px] sm:text-[10px] text-red-100 font-mono">Portfolio Intelligence</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                className="p-1.5 text-red-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Reset Conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-red-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Body Container */}
          <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-4 bg-[#08070e] scrollbar-thin">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] sm:max-w-[88%] p-3 sm:p-3.5 rounded-2xl ${
                    msg.sender === "user"
                      ? "bg-red-600 text-white rounded-br-none shadow-md shadow-red-600/20"
                      : "bg-[#120f20] text-slate-200 border border-red-900/40 rounded-bl-none shadow-sm"
                  }`}
                >
                  {renderFormattedMessage(msg.text)}

                  {/* Action Link Button if available */}
                  {msg.actionLink && (
                    <a
                      href={msg.actionLink.url}
                      target={msg.actionLink.isExternal ? "_blank" : "_self"}
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow transition-all min-h-[38px]"
                    >
                      <span>{msg.actionLink.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <span className="text-[10px] text-slate-500 font-mono mt-1 px-1">
                  {msg.timestamp}
                </span>

                {/* Quick Suggestion Prompts */}
                {msg.sender === "bot" && msg.quickPrompts && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[95%]">
                    {msg.quickPrompts.map((prompt, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => handleSendMessage(prompt)}
                        className="text-[10px] sm:text-[11px] px-2.5 py-1.5 rounded-full bg-[#120f20] text-slate-300 hover:text-white border border-red-900/40 hover:border-red-500/50 transition-all font-mono text-left active:scale-95"
                      >
                        ⚡ {prompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#120f20] border border-red-900/40 w-24">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-2.5 sm:p-3 bg-[#0c0914] border-t border-red-900/40 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Projects, Resume..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#08070e] border border-red-900/40 text-white placeholder-slate-500 text-base sm:text-xs focus:outline-none focus:border-red-500 font-sans min-h-[42px]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 sm:p-3 rounded-xl bg-red-600 hover:bg-red-500 text-white disabled:opacity-40 transition-all shadow shadow-red-600/30 min-h-[42px] min-w-[42px] flex items-center justify-center"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { HiX, HiTrash } from "react-icons/hi";
import { TbRobotFace } from "react-icons/tb";
import { AnimatePresence, motion } from "motion/react";
import { IoSend } from "react-icons/io5";
import ReactMarkdown from "react-markdown";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: Message = {
  id: 0,
  role: "assistant",
  content:
    "Hi, I’m Khaled’s AI assistant. What would you like to know about his work, experience or availability?",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const nextMessageId = useRef(1);

  useEffect(() => {
    const openChat = (event: Event) => {
      if (event.target instanceof HTMLElement) opener.current = event.target;
      setIsOpen(true);
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("open-portfolio-chat", openChat);
    return () => window.removeEventListener("open-portfolio-chat", openChat);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length > 1) messagesEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus({ preventScroll: true });
      const close = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          const previous = opener.current;
          (previous?.isConnected ? previous : trigger.current)?.focus({ preventScroll: true });
        }
      };
      document.addEventListener("keydown", close);
      return () => document.removeEventListener("keydown", close);
    }
  }, [isOpen]);

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { id: nextMessageId.current++, role: "user", content: trimmed };
    const replyId = nextMessageId.current++;
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const conversationMessages = updatedMessages
        .filter((m) => m !== WELCOME_MESSAGE)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversationMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages((prev) => [
        ...prev,
        { id: replyId, role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      const errMsg =
        error instanceof Error ? error.message : "Something went wrong";
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: "assistant",
          content: `Sorry, I encountered an error: ${errMsg}. Please try again.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        ref={trigger}
        onClick={() => {
          opener.current = trigger.current;
          setIsOpen(!isOpen);
        }}
        className="chat-launch"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? <HiX /> : <TbRobotFace />}
        {!isOpen && <span>Ask my AI</span>}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat"
            role="region"
            aria-label="Chat with Khaled’s AI assistant"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
            className="chat-panel"
          >
            <div className="chat-header">
              <TbRobotFace size={26} aria-hidden="true" />
              <h3>Khaled’s AI assistant</h3>
              <button
                type="button"
                onClick={clearChat}
                disabled={isLoading}
                className="p-2 rounded-lg hover:bg-black/10 disabled:opacity-50"
                aria-label="Clear chat"
                title="Clear chat"
              >
                <HiTrash className="text-lg" />
              </button>
            </div>

            {/* Messages */}
            <div role="log" className="flex-1 overflow-y-auto [overflow-wrap:anywhere] px-4 py-3 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${msg.role === "user"
                        ? "bg-[var(--mint)] text-[var(--ink)] rounded-br-md"
                        : "bg-dark-card text-[var(--heading)] rounded-bl-md"
                      }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm dark:prose-invert max-w-none [&>p]:mb-1 [&>p:last-child]:mb-0 [&>ul]:mb-1 [&>ol]:mb-1">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="chat-prompts">
                  {["What did Khaled build at Rwaq Meet?", "Tell me about his backend work.", "Is he available for a project?"].map(question => (
                    <button key={question} type="button" onClick={() => {
                      setInput(question);
                      inputRef.current?.focus();
                    }}>{question}</button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-dark-card rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={sendMessage}
              className="px-3 py-3 border-t border-dark-border"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Khaled…"
                  aria-label="Message" className="min-w-0 flex-1 bg-dark-card text-[var(--heading)] rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--accent)] placeholder:text-[var(--muted)]"
                  disabled={isLoading}
                  maxLength={2000}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-10 h-10 rounded-full bg-primary-500 text-[var(--ink)] flex items-center justify-center hover:bg-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                  aria-label="Send message"
                >
                  <IoSend className="text-lg" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

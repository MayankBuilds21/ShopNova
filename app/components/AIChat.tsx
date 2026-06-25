"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Zap, Minimize2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm Nova, your AI shopping assistant. I can help you find products, track orders, or answer any questions. What can I help you with? 🛍️",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: `You are Nova, ShopNova X's friendly AI shopping assistant. You help customers find products, answer questions about orders, shipping, returns, and provide personalized recommendations. Keep responses concise (2-3 sentences max). Be friendly and helpful. ShopNova X is a premium AI-powered commerce platform.`,
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();
      const text = data.content?.[0]?.text || "I'm here to help! What would you like to know?";

      setMessages(prev => [...prev, { role: "assistant", content: text }]);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I'm having trouble connecting right now. Please try again in a moment! 🔧",
      }]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Chat bubble */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ boxShadow: open ? "none" : ["0 0 20px rgba(0,229,255,0.4)", "0 0 40px rgba(0,229,255,0.2)", "0 0 20px rgba(0,229,255,0.4)"] }}
        transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
        style={{
          position: "fixed", bottom: "28px", right: "28px",
          width: "56px", height: "56px", borderRadius: "50%",
          background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
          border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 999, color: "#fff",
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageSquare size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              position: "fixed", bottom: "96px", right: "28px",
              width: "360px", height: "500px",
              background: "#0B1120",
              border: "1px solid rgba(0,229,255,0.2)",
              borderRadius: "20px",
              display: "flex", flexDirection: "column",
              zIndex: 998, overflow: "hidden",
              boxShadow: "0 0 60px rgba(0,229,255,0.1)",
            }}
          >
            {/* Header */}
            <div style={{
              padding: "16px 20px",
              background: "linear-gradient(135deg, rgba(0,229,255,0.1), rgba(124,58,237,0.1))",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "50%",
                background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <Zap size={18} color="#fff" fill="#fff" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#fff" }}>
                  Nova AI
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{
                    width: "6px", height: "6px", borderRadius: "50%",
                    background: "#22C55E",
                    boxShadow: "0 0 6px rgba(34,197,94,0.8)",
                  }} />
                  <span style={{ fontSize: "11px", color: "#94A3B8" }}>Online · AI Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: "none", border: "none",
                  cursor: "pointer", color: "#94A3B8",
                }}
              >
                <Minimize2 size={16} />
              </button>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1, overflowY: "auto",
              padding: "16px", display: "flex",
              flexDirection: "column", gap: "12px",
            }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  {msg.role === "assistant" && (
                    <div style={{
                      width: "28px", height: "28px", borderRadius: "50%",
                      background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, marginRight: "8px", alignSelf: "flex-end",
                    }}>
                      <Zap size={13} color="#fff" fill="#fff" />
                    </div>
                  )}
                  <div style={{
                    maxWidth: "75%",
                    padding: "10px 14px",
                    borderRadius: msg.role === "user"
                      ? "16px 16px 4px 16px"
                      : "16px 16px 16px 4px",
                    background: msg.role === "user"
                      ? "linear-gradient(135deg, #00E5FF, #7C3AED)"
                      : "#111827",
                    border: msg.role === "assistant"
                      ? "1px solid rgba(255,255,255,0.06)"
                      : "none",
                    fontSize: "13px",
                    color: "#fff",
                    lineHeight: 1.5,
                  }}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "50%",
                    background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Zap size={13} color="#fff" fill="#fff" />
                  </div>
                  <div style={{
                    padding: "10px 16px", background: "#111827",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "16px 16px 16px 4px",
                    display: "flex", gap: "4px", alignItems: "center",
                  }}>
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                        style={{
                          width: "6px", height: "6px",
                          borderRadius: "50%", background: "#94A3B8",
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div style={{
              padding: "12px 16px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              display: "flex", gap: "8px", alignItems: "center",
            }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Ask Nova anything..."
                style={{
                  flex: 1, padding: "10px 14px",
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "13px", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                style={{
                  width: "38px", height: "38px",
                  borderRadius: "10px",
                  background: input.trim() ? "#00E5FF" : "#111827",
                  border: "none", cursor: input.trim() ? "pointer" : "default",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: input.trim() ? "#050816" : "#94A3B8",
                  transition: "all 0.2s",
                }}
              >
                <Send size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
import React, { useState, useEffect, useRef } from "react";

const botResponses = {
  "How does Zoffer work?": "Simply forward any invoice or bill image to our WhatsApp number. Our AI instantly reads the document, extracts vendor name, amount, GST, and date — then updates your books automatically! 🤖",
  "What does it cost?": "Zoffer is free to try! Our starter plan is ₹499/month for up to 100 bills. Unlimited plans start at ₹999/month. No hidden charges. 💰",
  "Is my data secure?": "Absolutely! We use bank-grade AES-256 encryption. Your financial data is never shared with third parties. We comply with Indian Data Privacy regulations. 🔒",
  "Does it work with Tally?": "Yes! Zoffer integrates with Tally, Zoho Books, and other popular accounting software used by Indian businesses. Setup takes just 2 minutes. ✅",
  "Can I try it now?": "Of course! Just send 'Hi' to our WhatsApp number and forward your first bill. You'll see the magic within seconds! 🚀\n\nClick the green WhatsApp button below to start →",
};

const quickButtons = Object.keys(botResponses);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi there! 👋 I'm Zoffer's assistant. How can I help you today?" },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { from: "user", text }]);
    setInputVal("");
    setIsTyping(true);

    // Find best match or fallback
    const match = quickButtons.find((q) => text.toLowerCase().includes(q.toLowerCase().slice(0, 10)));
    const reply = match ? botResponses[match] : "Great question! For more details, please start a chat with us on WhatsApp and our team will help you right away. 😊";

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
    }, 1200);
  };

  return (
    <>
      {/* Chat Window */}
      <div
        style={{
          position: "fixed",
          bottom: 90,
          right: 24,
          width: 370,
          maxWidth: "calc(100vw - 48px)",
          height: 500,
          maxHeight: "70vh",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.18)",
          zIndex: 1000,
          display: "flex",
          flexDirection: "column",
          transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? "scale(1) translateY(0)" : "scale(0.8) translateY(20px)",
          pointerEvents: isOpen ? "all" : "none",
          background: "var(--z-gray-50)",
          border: "1px solid var(--z-gray-200)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #18b865, #0b9b4b)",
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: "white",
            }}
          >
            Z
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "white", fontWeight: 600, fontSize: 15 }}>Zoffer Assistant</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>
              {isTyping ? "typing..." : "Online"}
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "white",
              width: 30,
              height: 30,
              borderRadius: "50%",
              cursor: "pointer",
              fontSize: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            scrollbarWidth: "none",
          }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
                animation: "fadeInUp 0.3s ease both",
              }}
            >
              <div
                style={{
                  maxWidth: "80%",
                  padding: "10px 14px",
                  borderRadius: msg.from === "user" ? "14px 4px 14px 14px" : "4px 14px 14px 14px",
                  background: msg.from === "user"
                    ? "linear-gradient(135deg, #18b865, #0b9b4b)"
                    : "var(--z-gray-100)",
                  color: msg.from === "user" ? "white" : "var(--z-gray-800)",
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  whiteSpace: "pre-line",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: "4px 14px 14px 14px",
                  background: "var(--z-gray-100)",
                  display: "flex",
                  gap: 4,
                }}
              >
                {[0, 1, 2].map((j) => (
                  <div
                    key={j}
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "var(--z-gray-400)",
                      animation: `blink 1.4s infinite ${j * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quick reply buttons */}
          {messages.length <= 2 && !isTyping && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {quickButtons.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 50,
                    border: "1px solid var(--z-green-200)",
                    background: "var(--z-green-50)",
                    color: "var(--z-green-700)",
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "var(--z-green-500)";
                    e.target.style.color = "white";
                    e.target.style.borderColor = "var(--z-green-500)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "var(--z-green-50)";
                    e.target.style.color = "var(--z-green-700)";
                    e.target.style.borderColor = "var(--z-green-200)";
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid var(--z-gray-200)",
            display: "flex",
            gap: 8,
            background: "var(--z-gray-50)",
            flexShrink: 0,
          }}
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(inputVal)}
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: 50,
              border: "1px solid var(--z-gray-200)",
              background: "var(--z-gray-100)",
              color: "var(--z-gray-800)",
              fontSize: 13,
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => e.target.style.borderColor = "var(--z-green-400)"}
            onBlur={(e) => e.target.style.borderColor = "var(--z-gray-200)"}
          />
          <button
            onClick={() => sendMessage(inputVal)}
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "var(--z-green-500)",
              border: "none",
              color: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--z-green-600)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "var(--z-green-500)"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open chatbot"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #18b865, #0b9b4b)",
          border: "none",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 15px rgba(24,184,101,0.4)",
          zIndex: 1001,
          cursor: "pointer",
          transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          transform: isOpen ? "rotate(180deg)" : "rotate(0)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = isOpen ? "rotate(180deg) scale(1.1)" : "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 6px 25px rgba(24,184,101,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = isOpen ? "rotate(180deg)" : "rotate(0)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(24,184,101,0.4)";
        }}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 10h8" />
            <path d="M8 14h4" />
          </svg>
        )}
      </button>
    </>
  );
}

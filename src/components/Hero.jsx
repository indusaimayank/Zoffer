import React, { useEffect, useState, useRef } from "react";

const chatMessages = [
  { type: "sent", text: "📄 Here's the bill from Sharma Electronics", hasImage: true, delay: 0 },
  { type: "received", text: "✅ Invoice captured!\n\n💰 Amount: ₹24,500\n🏢 Vendor: Sharma Electronics\n📅 Date: 31 Mar 2026\n\nAdded to your books automatically!", delay: 2000 },
  { type: "sent", text: "What payments are pending?", delay: 6000 },
  { type: "received", text: "📊 You have 3 pending payments:\n\n1. Gupta Traders — ₹45,000\n2. Metro Supplies — ₹32,000\n3. Quick Print — ₹35,000\n\nTotal: ₹1,12,000", delay: 9000 },
  { type: "sent", text: "Send reminder to Gupta Traders", delay: 14000 },
  { type: "received", text: "📩 Reminder sent to Gupta Traders!\n\n\"Dear Gupta ji, a friendly reminder for ₹45,000 due since 15 Mar. Please process at your earliest.\"", delay: 17000 },
  { type: "sent", text: "📄 Another bill from Metro Supplies", hasImage: true, delay: 22000 },
  { type: "received", text: "✅ Got it!\n\n💰 Amount: ₹18,200\n🏢 Vendor: Metro Supplies\n📦 Items: Paper Reams x50, Ink Cartridges x10\n🧾 GST: ₹3,276\n\nBooked under Office Supplies! 📁", delay: 25000 },
  { type: "sent", text: "How much did I spend this month?", delay: 30000 },
  { type: "received", text: "📈 March 2026 Summary:\n\n💸 Total Expenses: ₹2,42,700\n📄 Bills Processed: 47\n📊 Top Category: Raw Materials (38%)\n💰 GST Claimed: ₹43,686\n\nYou spent 12% less than February! 🎉", delay: 33000 },
  { type: "sent", text: "Did Patel Brothers pay?", delay: 40000 },
  { type: "received", text: "✅ Yes! Patel Brothers paid ₹67,500 on 28 Mar via NEFT.\n\nRef: NEFT2603281452\n\nI've marked it as received in your books. 🧾", delay: 43000 },
  { type: "sent", text: "Show me today's cash flow", delay: 50000 },
  { type: "received", text: "💵 Today's Cash Flow:\n\n⬆️ Money In: ₹1,25,000\n⬇️ Money Out: ₹68,200\n📊 Net: +₹56,800\n\n3 payments expected tomorrow totaling ₹94,000 💪", delay: 53000 },
  { type: "sent", text: "Is GST filing ready?", delay: 60000 },
  { type: "received", text: "📋 GSTR-3B Status: Almost Ready!\n\n✅ Sales invoices: 23/23 matched\n✅ Purchase invoices: 45/47 matched\n⚠️ 2 invoices need vendor GSTIN\n\nShall I request GSTIN from those vendors? 📲", delay: 63000 },
  { type: "sent", text: "Yes, request it", delay: 70000 },
  { type: "received", text: "Done! 📩 Sent GSTIN request to:\n\n1. Royal Packaging\n2. City Electricals\n\nI'll notify you once they respond. Your filing will be ready to submit! ✅", delay: 73000 },
  { type: "sent", text: "Any overdue receivables?", delay: 82000 },
  { type: "received", text: "⏰ Overdue Receivables:\n\n🔴 Krishna Stores — ₹34,000 (12 days)\n🟡 Sunrise Traders — ₹22,500 (5 days)\n🟡 Bharat Metals — ₹15,000 (3 days)\n\nTotal Overdue: ₹71,500\n\nWant me to send follow-ups? 📩", delay: 85000 },
  { type: "sent", text: "Send reminders to all", delay: 92000 },
  { type: "received", text: "✅ Reminders sent to all 3!\n\nI used polite follow-up templates. I'll track responses and update you. 🤝\n\nAnything else you need? 😊", delay: 95000 },
  { type: "sent", text: "Create a P&L report for this quarter", delay: 104000 },
  { type: "received", text: "📊 Q4 FY2026 P&L Snapshot:\n\n💰 Revenue: ₹18,45,000\n💸 Expenses: ₹12,30,000\n📈 Net Profit: ₹6,15,000\n📊 Margin: 33.3%\n\nProfit is up 18% vs last quarter! 🚀\n\nFull PDF report sent to your email.", delay: 108000 },
  { type: "sent", text: "Thanks Zoffer! 🙌", delay: 116000 },
  { type: "received", text: "You're welcome! 😊\n\nRemember, just forward any bill anytime and I'll handle the rest. Happy to help your business grow! 🌟", delay: 119000 },
];

const CYCLE_DURATION = 125000; // ~2 min then restart

function WhatsAppChat() {
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatBodyRef = useRef(null);

  useEffect(() => {
    let timeoutIds = [];

    const startCycle = () => {
      setVisibleMessages([]);
      setIsTyping(false);
      timeoutIds = [];

      chatMessages.forEach((msg) => {
        if (msg.type === "received") {
          timeoutIds.push(setTimeout(() => setIsTyping(true), msg.delay));
        }
        timeoutIds.push(setTimeout(() => {
          setIsTyping(false);
          setVisibleMessages((prev) => [...prev, msg]);
        }, msg.delay + (msg.type === "received" ? 1500 : 0)));
      });

      // Schedule next cycle
      timeoutIds.push(setTimeout(startCycle, CYCLE_DURATION));
    };

    startCycle();
    return () => timeoutIds.forEach(clearTimeout);
  }, []);

  // Auto-scroll to bottom when new messages appear or typing starts
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [visibleMessages, isTyping]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 380,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 25px 60px rgba(0,0,0,0.12), 0 4px 20px rgba(0,0,0,0.06)",
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Chat Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #128C7E 0%, #075E54 100%)",
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #18b865, #0b9b4b)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            fontWeight: 700,
            color: "white",
            flexShrink: 0,
          }}
        >
          Z
        </div>
        <div>
          <div style={{ color: "white", fontWeight: 600, fontSize: 15, lineHeight: 1.3 }}>
            Zoffer AI
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, lineHeight: 1.3 }}>
            {isTyping ? "typing..." : "online"}
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 16 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)">
            <path d="M15.9 14.3H15L14.7 14C15.7 12.8 16.3 11.3 16.3 9.7C16.3 6.1 13.4 3.1 9.7 3.1C6.1 3.1 3.1 6 3.1 9.7C3.1 13.3 6 16.3 9.7 16.3C11.3 16.3 12.8 15.7 14 14.7L14.3 15V15.9L19.3 20.9L20.9 19.3L15.9 14.3ZM9.7 14.3C7.1 14.3 5.1 12.2 5.1 9.7C5.1 7.1 7.2 5.1 9.7 5.1C12.3 5.1 14.3 7.2 14.3 9.7C14.3 12.2 12.2 14.3 9.7 14.3Z"/>
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)">
            <circle cx="12" cy="5" r="2"/>
            <circle cx="12" cy="12" r="2"/>
            <circle cx="12" cy="19" r="2"/>
          </svg>
        </div>
      </div>

      {/* Chat Body — fixed height with auto-scroll */}
      <div
        ref={chatBodyRef}
        style={{
          background: "#ECE5DD",
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c4bdb4' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          padding: "16px 12px",
          height: 340,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {visibleMessages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.type === "sent" ? "flex-end" : "flex-start",
              animation: "fadeInUp 0.4s var(--ease-smooth) both",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                maxWidth: "80%",
                padding: msg.hasImage ? "6px 6px 8px 6px" : "8px 12px",
                borderRadius: msg.type === "sent"
                  ? "12px 4px 12px 12px"
                  : "4px 12px 12px 12px",
                background: msg.type === "sent" ? "#DCF8C6" : "#FFFFFF",
                boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                fontSize: 13,
                lineHeight: 1.45,
                color: "#303030",
                whiteSpace: "pre-line",
              }}
            >
              {msg.hasImage && (
                <div
                  style={{
                    width: "100%",
                    height: 100,
                    borderRadius: 8,
                    marginBottom: 6,
                    background: "linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                  }}
                >
                  🧾
                </div>
              )}
              {msg.text}
              <div
                style={{
                  fontSize: 10,
                  color: "#999",
                  textAlign: "right",
                  marginTop: 4,
                }}
              >
                {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
                {msg.type === "sent" && " ✓✓"}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={{ display: "flex", justifyContent: "flex-start", flexShrink: 0 }}>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: "4px 12px 12px 12px",
                background: "#FFFFFF",
                boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                display: "flex",
                gap: 4,
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#999",
                    animation: `blink 1.4s infinite ${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: "var(--gradient-hero)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Background decorations */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(24,184,101,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          right: "-10%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-z" style={{ paddingTop: "7rem", paddingBottom: "4rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left Content */}
          <div style={{ textAlign: "center" }} className="hero-content">
            {/* Badge */}
            <div
              className="animate-fade-in-down"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px 6px 8px",
                background: "var(--z-green-50)",
                border: "1px solid var(--z-green-200)",
                borderRadius: 50,
                fontSize: 13,
                fontWeight: 500,
                color: "var(--z-green-700)",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 24,
                  height: 24,
                  background: "var(--z-green-500)",
                  borderRadius: "50%",
                  fontSize: 12,
                }}
              >
                ✨
              </span>
              AI-Powered Accounting for India
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-in-up"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "var(--z-gray-900)",
                marginBottom: "1.25rem",
              }}
            >
              Your AI Accountant
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #18b865 0%, #0b9b4b 40%, #2563eb 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                on WhatsApp
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className="animate-fade-in-up delay-200"
              style={{
                fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
                color: "var(--z-gray-500)",
                maxWidth: 560,
                margin: "0 auto 2rem",
                lineHeight: 1.6,
              }}
            >
              Automatically manage bills, track expenses, and settle payments
              — just by forwarding messages on WhatsApp.
            </p>

            {/* CTA Buttons */}
            <div
              className="animate-fade-in-up delay-300"
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary animate-pulse-glow"
                style={{ fontSize: "1.05rem", padding: "1rem 2.25rem" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Start on WhatsApp
              </a>
              <a href="#how-it-works" className="btn-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Watch Demo
              </a>
            </div>

            {/* Social proof micro */}
            <div
              className="animate-fade-in delay-500"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                marginTop: "2rem",
                fontSize: 13,
                color: "var(--z-gray-400)",
              }}
            >
              <div style={{ display: "flex" }}>
                {["😊", "🤩", "💪", "🙌"].map((emoji, i) => (
                  <span
                    key={i}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "var(--z-gray-100)",
                      border: "2px solid white",
                      marginLeft: i > 0 ? -8 : 0,
                      fontSize: 14,
                    }}
                  >
                    {emoji}
                  </span>
                ))}
              </div>
              <span>Trusted by <strong style={{ color: "var(--z-gray-700)" }}>500+</strong> businesses</span>
            </div>
          </div>

          {/* Right - WhatsApp Chat Mockup */}
          <div
            className="animate-scale-in delay-400 perspective-container"
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div className="animate-tilt-float">
              <WhatsAppChat />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: "linear-gradient(to bottom, transparent, white)",
          pointerEvents: "none",
        }}
      />

      <style>{`
        @media (min-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .hero-content {
            text-align: left !important;
          }
          .hero-content > div:last-of-type,
          .hero-content > div:nth-child(4),
          .hero-content > p {
            margin-left: 0 !important;
            margin-right: auto !important;
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}

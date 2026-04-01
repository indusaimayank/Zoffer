import React, { useEffect, useState, useRef } from "react";

const billCards = [
  { id: 1, vendor: "Sharma Electronics", amount: "₹24,500", emoji: "🧾", color: "#ef4444" },
  { id: 2, vendor: "Metro Supplies", amount: "₹32,000", emoji: "📄", color: "#f59e0b" },
  { id: 3, vendor: "Gupta Traders", amount: "₹45,000", emoji: "🧾", color: "#8b5cf6" },
  { id: 4, vendor: "Quick Print", amount: "₹35,000", emoji: "📑", color: "#ec4899" },
  { id: 5, vendor: "Royal Packaging", amount: "₹18,200", emoji: "🧾", color: "#06b6d4" },
  { id: 6, vendor: "City Electricals", amount: "₹67,500", emoji: "📄", color: "#f97316" },
];

const scatterTargets = [
  { x: 27, y: 20, r: -18 },
  { x: 70, y: 18, r: 22 },
  { x: 22, y: 50, r: 15 },
  { x: 78, y: 48, r: -20 },
  { x: 28, y: 78, r: 20 },
  { x: 72, y: 75, r: -16 },
];

const organizedTargets = [
  { x: 49, y: 48, r: -5 },
  { x: 51, y: 50, r: 4 },
  { x: 48, y: 51, r: -3 },
  { x: 52, y: 49, r: 6 },
  { x: 49, y: 52, r: -1 },
  { x: 50, y: 50, r: 0 },
];

const bottomLeftTargets = [
  { x: 4, y: 92, r: -5 },
  { x: 4, y: 92, r: 4 },
  { x: 4, y: 92, r: -3 },
  { x: 4, y: 92, r: 6 },
  { x: 4, y: 92, r: -1 },
  { x: 4, y: 92, r: 0 },
];

const chatMessages = [
  { type: "sent", text: "📄 Here's the bill from Sharma Electronics", hasFile: true, delay: 1000 },
  { type: "received", text: "✅ Captured!\n💰 ₹24,500\n🏢 Sharma Electronics\n📅 31 Mar 2026\n\nAdded to your books!", delay: 4000 },
  { type: "sent", text: "📄 Bill from Metro Supplies", hasFile: true, delay: 9000 },
  { type: "received", text: "✅ Got it!\n💰 ₹32,000\n🏢 Metro Supplies\n📦 Paper & Ink\n🧾 GST: ₹5,760\n\nBooked!", delay: 12000 },
];

function AutoPlayingChatBody() {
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

      timeoutIds.push(setTimeout(startCycle, 18000));
    };

    startCycle();
    return () => timeoutIds.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [visibleMessages, isTyping]);

  return (
    <div
      ref={chatBodyRef}
      style={{
        background: "#ECE5DD",
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c4bdb4' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        padding: "12px 10px",
        minHeight: 320,
        maxHeight: 320,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 7,
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {visibleMessages.map((msg, i) => (
        <div key={i} style={{ display: "flex", justifyContent: msg.type === "sent" ? "flex-end" : "flex-start", animation: "fadeInUp 0.4s ease both" }}>
          <div style={{
            maxWidth: "82%",
            padding: msg.hasFile ? "5px 5px 7px 5px" : "7px 11px",
            borderRadius: msg.type === "sent" ? "12px 4px 12px 12px" : "4px 12px 12px 12px",
            background: msg.type === "sent" ? "#DCF8C6" : "#FFFFFF",
            boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
            fontSize: 11.5,
            lineHeight: 1.45,
            color: "#303030",
            whiteSpace: "pre-line",
          }}>
            {msg.hasFile && (
              <div style={{ width: "100%", height: 44, borderRadius: 6, marginBottom: 3, background: "linear-gradient(135deg, #f0f4f8, #e2e8f0)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🧾</div>
            )}
            {msg.text}
            <div style={{ fontSize: 9, color: "#999", textAlign: "right", marginTop: 2 }}>
              {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
              {msg.type === "sent" && " ✓✓"}
            </div>
          </div>
        </div>
      ))}

      {isTyping && (
        <div style={{ display: "flex", justifyContent: "flex-start" }}>
          <div style={{ padding: "7px 12px", borderRadius: "4px 12px 12px 12px", background: "#FFF", display: "flex", gap: 3 }}>
            {[0, 1, 2].map((j) => (
              <div key={j} style={{ width: 5, height: 5, borderRadius: "50%", background: "#999", animation: `blink 1.4s infinite ${j * 0.2}s` }} />
            ))}
          </div>
        </div>
      )}

      {visibleMessages.length === 0 && (
        <div style={{ textAlign: "center", padding: "4rem 1rem", color: "#999", fontSize: 12 }}>
          <div style={{ fontSize: 36, marginBottom: 6 }}>📲</div>
          Forward your bills here...
        </div>
      )}
    </div>
  );
}

const solutionSteps = [
  {
    icon: "📤",
    title: "Forward the bill",
    desc: "Just forward any invoice to Zoffer on WhatsApp.",
    visual: (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ padding: "8px 12px", borderRadius: "12px 4px 12px 12px", background: "#DCF8C6", fontSize: 12, color: "#303030" }}>
          📎 Invoice_march.pdf
        </div>
      </div>
    ),
  },
  {
    icon: "🤖",
    title: "AI reads & extracts",
    desc: "Our AI extracts vendor, amount, date, GST, and items instantly.",
    visual: (
      <div style={{ background: "#f9fafb", borderRadius: 8, padding: 8, fontSize: 11, fontFamily: "monospace", color: "#16a34a" }}>
        ✓ Sharma Electronics<br />✓ ₹24,500 (18% GST)
      </div>
    ),
  },
  {
    icon: "📊",
    title: "Books updated instantly",
    desc: "Data entered automatically without manual work.",
    visual: (
      <div style={{ background: "#f0fdf4", borderRadius: 8, padding: "8px", textAlign: "center", fontWeight: 700, color: "#16a34a" }}>
        ✅ Synced to tally
      </div>
    ),
  },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HeroFlow() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const currentProgress = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const totalScroll = container.scrollHeight - window.innerHeight;
      const scrolled = -rect.top;
      const raw = Math.max(0, Math.min(1, scrolled / totalScroll));

      const animate = () => {
        currentProgress.current += (raw - currentProgress.current) * 0.12;
        if (Math.abs(currentProgress.current - raw) > 0.0005) {
          setProgress(currentProgress.current);
          rafRef.current = requestAnimationFrame(animate);
        } else {
          currentProgress.current = raw;
          setProgress(raw);
        }
      };

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const heroFade = Math.max(0, 1 - progress / 0.20);
  const scatterToCenter = easeOut(Math.max(0, Math.min(1, (progress - 0.18) / 0.17)));
  const moveToCorner = easeInOut(Math.max(0, Math.min(1, (progress - 0.45) / 0.15)));
  const whatsappIn = easeOut(Math.max(0, Math.min(1, (progress - 0.60) / 0.10)));
  const solutionProgress = Math.max(0, Math.min(1, (progress - 0.70) / 0.30));

  const getCardPosition = (i) => {
    const scatter = scatterTargets[i];
    const organized = organizedTargets[i];
    const corner = bottomLeftTargets[i];

    let x, y, r;

    if (progress < 0.35) {
      x = lerp(scatter.x, organized.x, scatterToCenter);
      y = lerp(scatter.y, organized.y, scatterToCenter);
      r = lerp(scatter.r, organized.r, scatterToCenter);
    } else if (progress < 0.45) {
      x = organized.x;
      y = organized.y;
      r = organized.r;
    } else {
      x = lerp(organized.x, corner.x, moveToCorner);
      y = lerp(organized.y, corner.y, moveToCorner);
      r = lerp(organized.r, corner.r, moveToCorner);
    }

    return { x, y, r };
  };

  const getTagline = () => {
    if (progress < 0.25 || progress > 0.60) return null;
    if (progress < 0.40) return { badge: "📂 The Mess is Real", title: "Your invoices are", highlight: "everywhere", color: "#ef4444" };
    return { badge: "✅ Organized!", title: "Zoffer brings", highlight: "order", color: "#18b865" };
  };

  const tagline = getTagline();

  return (
    <div ref={containerRef} style={{ minHeight: "600vh", position: "relative" }}>
      <div style={{
        position: "sticky",
        top: 0,
        height: "100vh",
        overflow: "hidden",
        background: "linear-gradient(135deg, #f8fafc 0%, #f0fdf4 50%, #eff6ff 100%)",
      }}>
        {/* Background decorations */}
        <div style={{
          position: "absolute", top: "10%", left: "-5%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(24,184,101,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "5%", right: "-10%",
          width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* ── Hero Content ── */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, calc(-50% + ${-progress * 60}px))`,
          textAlign: "center",
          zIndex: 10,
          opacity: heroFade,
          pointerEvents: heroFade < 0.1 ? "none" : "all",
          width: "100%",
          maxWidth: 660,
          padding: "0 1.5rem",
          transition: "opacity 0.05s linear",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px 6px 8px", background: "#f0fdf4",
            border: "1px solid #bbf7d0", borderRadius: 50,
            fontSize: 13, fontWeight: 500, color: "#15803d", marginBottom: "1.5rem",
          }}>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 24, height: 24, background: "#22c55e", borderRadius: "50%", fontSize: 12,
            }}>✨</span>
            AI-Powered Accounting for India
          </div>

          <h1 style={{
            fontSize: "clamp(2.5rem, 6vw, 4.2rem)", fontWeight: 800, lineHeight: 1.08,
            letterSpacing: "-0.03em", color: "#111827", marginBottom: "1.25rem",
          }}>
            Your AI Accountant
            <br />
            <span style={{
              background: "linear-gradient(135deg, #18b865 0%, #0b9b4b 40%, #2563eb 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>on WhatsApp</span>
          </h1>

          <p style={{
            fontSize: "clamp(1.05rem, 2vw, 1.25rem)", color: "#6b7280", maxWidth: 560,
            margin: "0 auto 2rem", lineHeight: 1.6,
          }}>
            Automatically manage bills, track expenses, and settle payments
            — just by forwarding messages on WhatsApp.
          </p>
        </div>

        {/* ── Tagline (Center Phase) ── */}
        {tagline && (
          <div style={{
            position: "absolute", top: "12%", left: "50%", transform: "translateX(-50%)",
            textAlign: "center", zIndex: 10,
            opacity: Math.min(1, (progress - 0.25) * 5),
            maxWidth: 600, padding: "0 1rem",
            transition: "opacity 0.1s linear",
          }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px",
              background: tagline.color === "#ef4444" ? "#fef2f2" : "#f0fdf4",
              border: `1px solid ${tagline.color === "#ef4444" ? "#fecaca" : "#bbf7d0"}`,
              borderRadius: 50, fontSize: 13, fontWeight: 500,
              color: tagline.color === "#ef4444" ? "#dc2626" : "#15803d",
              marginBottom: "0.75rem",
            }}>
              {tagline.badge}
            </div>
            <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1f2937", marginBottom: "0.5rem" }}>
              {tagline.title} <span style={{ color: tagline.color }}>{tagline.highlight}</span>
            </h2>
          </div>
        )}

        {/* ── Bill Cards ── */}
        {billCards.map((card, i) => {
          const pos = getCardPosition(i);
          const scale = progress > 0.45 ? lerp(0.95, 0.1, moveToCorner) : 1;
          const opacity = progress > 0.45 ? lerp(1, 0, moveToCorner) : 1;
          const showCapture = progress > 0.35 && progress < 0.55;

          return (
            <div
              key={card.id}
              style={{
                position: "absolute",
                left: `${pos.x}%`, top: `${pos.y}%`,
                transform: `translate(-50%, -50%) rotate(${pos.r}deg) scale(${scale})`,
                opacity: opacity,
                width: "clamp(125px, 14vw, 150px)", padding: "11px 13px",
                borderRadius: 14, background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(8px)",
                border: `1.5px solid ${showCapture ? card.color + "30" : "rgba(0,0,0,0.06)"}`,
                boxShadow: showCapture ? `0 4px 20px ${card.color}15` : "0 2px 12px rgba(0,0,0,0.06)",
                zIndex: 6,
                willChange: "transform, left, top, opacity",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 16 }}>{card.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: "#4b5563", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {card.vendor}
                </span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: card.color }}>
                {card.amount}
              </div>
              {showCapture && (
                <div style={{ marginTop: 3, fontSize: 9, color: "#16a34a", fontWeight: 500 }}>
                  ✅ Captured
                </div>
              )}
            </div>
          );
        })}

        {/* ── Solution Section — left half, centered at 26% ── */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "26%",
          transform: "translate(-50%, -50%)",
          width: "42%",
          maxWidth: 420,
          opacity: Math.min(1, solutionProgress * 2),
          pointerEvents: solutionProgress > 0.1 ? "all" : "none",
          zIndex: 8,
          willChange: "opacity",
        }}>
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "5px 14px", background: "#f0fdf4",
              border: "1px solid #bbf7d0", borderRadius: 50,
              fontSize: 13, fontWeight: 500, color: "#15803d", marginBottom: "1rem",
            }}>
              💡 The Solution
            </div>
            <h2 style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)", fontWeight: 700, marginBottom: "0.5rem", color: "#111827" }}>
              Zoffer does it for you —{" "}
              <span style={{ background: "linear-gradient(135deg, #18b865, #2563eb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                instantly
              </span>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "#6b7280", lineHeight: 1.5 }}>
              No apps to learn. No data entry. Just forward and forget. Zoffer handles everything inside WhatsApp.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {solutionSteps.map((step, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(0,0,0,0.05)",
                borderRadius: 16,
                padding: "1rem 1.1rem",
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                opacity: solutionProgress > i * 0.3 ? 1 : 0,
                transform: solutionProgress > i * 0.3 ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}>
                <div style={{ fontSize: 22, flexShrink: 0 }}>{step.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.2rem", color: "#111827" }}>{step.title}</h3>
                  <p style={{ fontSize: "0.82rem", color: "#6b7280", marginBottom: "0.6rem", lineHeight: 1.4 }}>{step.desc}</p>
                  {step.visual}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── WhatsApp Interface — right half, centered at 74% ── */}
        <div style={{
          position: "absolute",
          left: whatsappIn > 0 ? lerp(115, 74, whatsappIn) + "%" : "150%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "clamp(280px, 24vw, 340px)",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: whatsappIn > 0.1 ? "0 20px 50px rgba(0,0,0,0.12)" : "none",
          background: "#ffffff",
          border: "1px solid rgba(0,0,0,0.06)",
          opacity: whatsappIn,
          zIndex: 8,
          willChange: "left, opacity",
        }}>
          {/* Header */}
          <div style={{ background: "linear-gradient(135deg, #128C7E, #075E54)", padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #18b865, #0b9b4b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "white", flexShrink: 0 }}>Z</div>
            <div>
              <div style={{ color: "white", fontWeight: 600, fontSize: 14 }}>Zoffer AI</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>online</div>
            </div>
          </div>

          <AutoPlayingChatBody />

          {/* Input bar */}
          <div style={{ padding: "7px 10px", background: "#f0f0f0", display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ flex: 1, padding: "7px 12px", borderRadius: 18, background: "white", fontSize: 11, color: "#999" }}>Type a message...</div>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#128C7E", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        {progress < 0.1 && (
          <div style={{
            position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 10,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 5, opacity: 1 - progress * 10,
          }}>
            <div style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase" }}>Scroll to see the magic</div>
            <div style={{ width: 22, height: 36, borderRadius: 11, border: "2px solid #d1d5db", display: "flex", justifyContent: "center", paddingTop: 5 }}>
              <div style={{ width: 3, height: 7, borderRadius: 2, background: "#22c55e", animation: "scroll-dot 1.5s ease-in-out infinite" }} />
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scroll-dot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
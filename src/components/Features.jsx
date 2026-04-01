import React from "react";
import { useReveal } from "../hooks/useReveal";

const features = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: "AI Bill Capture",
    desc: "Extracts vendor, amount, GST, date, and line items from any invoice image in seconds.",
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    bg: "var(--z-green-50)",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: "Auto Bookkeeping",
    desc: "Your accounts are updated in real-time. No more end-of-month reconciliation headaches.",
    gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
    bg: "var(--z-blue-50)",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    title: "WhatsApp First",
    desc: "No new apps to install or learn. Works where you already spend your day — WhatsApp.",
    gradient: "linear-gradient(135deg, #22c55e, #16a34a)",
    bg: "#f0fdf4",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <path d="M8 10h8"/>
        <path d="M8 14h4"/>
      </svg>
    ),
    title: "Smart Dispute Resolution",
    desc: "AI helps resolve payment disputes by cross-referencing invoices and communication history.",
    gradient: "linear-gradient(135deg, #a855f7, #7c3aed)",
    bg: "#f5f3ff",
  },
];

export default function Features() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="features"
      ref={ref}
      className="section-padding"
      style={{
        background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blob */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(24,184,101,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-z">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 600,
            margin: "0 auto 3.5rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s var(--ease-smooth)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 14px",
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              color: "#15803d",
              marginBottom: "1rem",
            }}
          >
            ⚡ Features
          </div>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "0.75rem", color: "#111827" }}>
            Everything you need,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #18b865, #2563eb)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              nothing you don't
            </span>
          </h2>
          <p style={{ fontSize: "1.1rem", color: "#6b7280", lineHeight: 1.6 }}>
            Powerful AI features packed into the simplest interface — WhatsApp.
          </p>
        </div>

        {/* Feature Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                padding: "2rem",
                borderRadius: 20,
                border: "1px solid rgba(0,0,0,0.05)",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(12px)",
                transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${i * 120}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 20px 40px -10px rgba(0,0,0,0.08)";
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
                e.currentTarget.style.background = "rgba(255,255,255,0.9)";
                e.currentTarget.querySelector(".feature-icon").style.transform = "scale(1.1) rotate(-5deg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.05)";
                e.currentTarget.style.background = "rgba(255,255,255,0.7)";
                e.currentTarget.querySelector(".feature-icon").style.transform = "scale(1) rotate(0)";
              }}
            >
              {/* Gradient stripe top */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: f.gradient,
                  opacity: 0.7,
                }}
              />

              <div
                className="feature-icon"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: f.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                  transition: "transform 0.3s var(--ease-spring)",
                }}
              >
                <div style={{ color: f.gradient.includes("10b981") ? "#10b981" : f.gradient.includes("3b82f6") ? "#3b82f6" : f.gradient.includes("22c55e") ? "#22c55e" : "#a855f7" }}>
                  {f.icon}
                </div>
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  marginBottom: "0.6rem",
                  color: "#111827",
                }}
              >
                {f.title}
              </h3>

              <p
                style={{
                  fontSize: "0.95rem",
                  color: "#6b7280",
                  lineHeight: 1.6,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

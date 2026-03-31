import React from "react";
import { useReveal } from "../hooks/useReveal";

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="9" y1="15" x2="15" y2="15"/>
      </svg>
    ),
    title: "Bills scattered across WhatsApp",
    desc: "Invoices buried in group chats, personal messages, and forwarded images that you can never find again.",
    color: "#ef4444",
    bg: "#fef2f2",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "Manual data entry takes hours",
    desc: "Typing every invoice detail into spreadsheets or accounting software wastes your most valuable resource — time.",
    color: "#f59e0b",
    bg: "#fffbeb",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: "Missed or delayed payments",
    desc: "Without tracking, payments slip through the cracks — damaging supplier relationships and your cash flow.",
    color: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <line x1="18" y1="8" x2="23" y2="13"/>
        <line x1="23" y1="8" x2="18" y2="13"/>
      </svg>
    ),
    title: "Hiring accountants is expensive",
    desc: "Full-time bookkeepers cost ₹15,000–30,000/month. For small businesses, that's money better spent growing.",
    color: "#ec4899",
    bg: "#fdf2f8",
  },
];

export default function Problem() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="problem"
      ref={ref}
      className="section-padding"
      style={{ background: "white" }}
    >
      <div className="container-z">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 650,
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
              background: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              color: "#dc2626",
              marginBottom: "1rem",
            }}
          >
            😩 The Problem
          </div>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "0.75rem" }}>
            Accounting is broken for{" "}
            <span style={{ color: "#ef4444" }}>small businesses</span>
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--z-gray-500)", lineHeight: 1.6 }}>
            You started a business to build something great — not to chase receipts and punch numbers into spreadsheets.
          </p>
        </div>

        {/* Problem Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {problems.map((p, i) => (
            <div
              key={i}
              style={{
                padding: "1.75rem",
                borderRadius: 20,
                border: "1px solid var(--z-gray-100)",
                background: "white",
                transition: "all 0.4s var(--ease-smooth)",
                cursor: "default",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${i * 120}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "var(--shadow-xl)";
                e.currentTarget.style.borderColor = p.color + "30";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "var(--z-gray-100)";
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: p.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: p.color,
                  marginBottom: "1rem",
                }}
              >
                {p.icon}
              </div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--z-gray-800)" }}>
                {p.title}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "var(--z-gray-500)", lineHeight: 1.6 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

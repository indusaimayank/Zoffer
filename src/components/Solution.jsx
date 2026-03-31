import React from "react";
import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    num: "01",
    icon: "📤",
    title: "Forward the bill",
    desc: "Just forward any invoice, receipt, or bill image to Zoffer on WhatsApp. That's it.",
    visual: (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#DCF8C6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>👤</div>
          <div style={{ background: "#DCF8C6", padding: "8px 12px", borderRadius: "12px 4px 12px 12px", fontSize: 12, color: "#303030" }}>
            📎 Invoice_march.pdf
          </div>
        </div>
      </div>
    ),
  },
  {
    num: "02",
    icon: "🤖",
    title: "AI reads & extracts",
    desc: "Our AI instantly reads the document, extracts vendor name, amount, date, GST, and line items.",
    visual: (
      <div style={{ background: "var(--z-gray-50)", borderRadius: 12, padding: 12, fontSize: 12, fontFamily: "monospace" }}>
        <div style={{ color: "var(--z-green-600)" }}>✓ Vendor: Sharma Electronics</div>
        <div style={{ color: "var(--z-green-600)" }}>✓ Amount: ₹24,500</div>
        <div style={{ color: "var(--z-green-600)" }}>✓ GST: 18% — ₹4,410</div>
        <div style={{ color: "var(--z-green-600)" }}>✓ Date: 31-Mar-2026</div>
      </div>
    ),
  },
  {
    num: "03",
    icon: "📊",
    title: "Books updated instantly",
    desc: "Data is automatically entered into your accounting books. No manual work, no errors, no delays.",
    visual: (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ flex: 1, background: "var(--z-green-50)", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--z-green-600)" }}>₹2.4L</div>
          <div style={{ fontSize: 10, color: "var(--z-gray-400)" }}>This month</div>
        </div>
        <div style={{ flex: 1, background: "var(--z-blue-50)", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--z-blue-600)" }}>47</div>
          <div style={{ fontSize: 10, color: "var(--z-gray-400)" }}>Entries</div>
        </div>
      </div>
    ),
  },
];

export default function Solution() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="solution"
      ref={ref}
      className="section-padding"
      style={{
        background: "linear-gradient(180deg, var(--z-gray-50) 0%, white 100%)",
      }}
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
              background: "var(--z-green-50)",
              border: "1px solid var(--z-green-200)",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              color: "var(--z-green-700)",
              marginBottom: "1rem",
            }}
          >
            💡 The Solution
          </div>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "0.75rem" }}>
            Zoffer does it for you —{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #18b865, #2563eb)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              instantly
            </span>
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--z-gray-500)", lineHeight: 1.6 }}>
            No apps to learn. No data entry. Just forward and forget. Zoffer handles
            everything inside WhatsApp.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
            position: "relative",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              className="card-glass"
              style={{
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.7s var(--ease-smooth)",
                transitionDelay: `${i * 150}ms`,
              }}
            >
              {/* Step number */}
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  fontSize: 48,
                  fontWeight: 800,
                  color: "var(--z-gray-100)",
                  lineHeight: 1,
                  letterSpacing: "-0.05em",
                }}
              >
                {step.num}
              </div>

              <div
                style={{
                  fontSize: 36,
                  marginBottom: "1rem",
                }}
              >
                {step.icon}
              </div>

              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  marginBottom: "0.6rem",
                  color: "var(--z-gray-900)",
                }}
              >
                {step.title}
              </h3>

              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--z-gray-500)",
                  lineHeight: 1.6,
                  marginBottom: "1.25rem",
                }}
              >
                {step.desc}
              </p>

              {/* Mini visual */}
              {step.visual}

              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block"
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: -28,
                    width: 56,
                    height: 2,
                    background: "linear-gradient(90deg, var(--z-green-200), transparent)",
                    zIndex: 2,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

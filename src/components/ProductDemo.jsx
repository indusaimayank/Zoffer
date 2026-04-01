import React, { useState } from "react";
import { useReveal } from "../hooks/useReveal";

export default function ProductDemo() {
  const [ref, isVisible] = useReveal();
  const [activeTab, setActiveTab] = useState("after");

  const beforeItems = [
    { icon: "📋", text: "Open WhatsApp → Find bill → Screenshot" },
    { icon: "💻", text: "Open accounting software → Login" },
    { icon: "⌨️", text: "Type vendor name, amount, date, GST..." },
    { icon: "🔍", text: "Cross-check totals manually" },
    { icon: "📁", text: "Save and categorize entry" },
    { icon: "⏱️", text: "Total time: ~15 minutes per bill" },
  ];

  const afterItems = [
    { icon: "📤", text: "Forward bill image to Zoffer on WhatsApp" },
    { icon: "✅", text: "Done! AI handles everything else." },
    { icon: "⏱️", text: "Total time: ~5 seconds" },
  ];

  return (
    <section
      id="product-demo"
      ref={ref}
      className="section-padding"
      style={{ background: "white" }}
    >
      <div className="container-z">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 600,
            margin: "0 auto 3rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 14px",
              background: "#f5f3ff",
              border: "1px solid #e9d5ff",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              color: "#7c3aed",
              marginBottom: "1rem",
            }}
          >
            🎬 See the Difference
          </div>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "0.75rem", color: "#111827" }}>
            Before vs After Zoffer
          </h2>
          <p style={{ fontSize: "1.1rem", color: "#6b7280", lineHeight: 1.6 }}>
            What used to take 15 minutes now takes 5 seconds.
          </p>
        </div>

        {/* Toggle */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "2.5rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "rgba(0,0,0,0.03)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(0,0,0,0.05)",
              borderRadius: 50,
              padding: 6,
            }}
          >
            {["before", "after"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "0.6rem 1.75rem",
                  borderRadius: 50,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  background: activeTab === tab
                    ? "white"
                    : "transparent",
                  color: activeTab === tab
                    ? tab === "before" ? "#dc2626" : "#16a34a"
                    : "#6b7280",
                  boxShadow: activeTab === tab ? "0 4px 12px -2px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {tab === "before" ? "❌ Before Zoffer" : "✅ With Zoffer"}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison */}
        <div
          style={{
            maxWidth: 600,
            margin: "0 auto",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s",
          }}
        >
          <div
            style={{
              borderRadius: 20,
              border: `1px solid ${activeTab === "before" ? "#fecaca" : "#bbf7d0"}`,
              boxShadow: "0 20px 40px -10px rgba(0,0,0,0.05)",
              overflow: "hidden",
              transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "1rem 1.5rem",
                background: activeTab === "before" ? "#fef2f2" : "#f0fdf4",
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderBottom: `1px solid ${activeTab === "before" ? "#fecaca" : "#bbf7d0"}`,
                transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: activeTab === "before" ? "#ef4444" : "#22c55e",
                }}
              />
              <span style={{
                fontWeight: 600,
                fontSize: 14,
                color: activeTab === "before" ? "#b91c1c" : "#15803d",
              }}>
                {activeTab === "before" ? "Traditional Accounting" : "With Zoffer AI"}
              </span>
            </div>

            {/* Content */}
            <div style={{ padding: "1.5rem" }}>
              {(activeTab === "before" ? beforeItems : afterItems).map(
                (item, i) => (
                  <div
                    key={`${activeTab}-${i}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "0.75rem 0",
                      borderBottom:
                        i < (activeTab === "before" ? beforeItems : afterItems).length - 1
                          ? "1px solid rgba(0,0,0,0.04)"
                          : "none",
                      animation: "fadeInUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
                      animationDelay: `${i * 80}ms`,
                    }}
                  >
                    <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
                    <span
                      style={{
                        fontSize: "0.95rem",
                        color: "#4b5563",
                        fontWeight: i === (activeTab === "before" ? beforeItems : afterItems).length - 1 ? 700 : 400,
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                )
              )}
            </div>

            {/* Footer stat */}
            <div
              style={{
                padding: "1rem 1.5rem",
                background: activeTab === "before" ? "#fef2f2" : "#f0fdf4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                borderTop: `1px solid ${activeTab === "before" ? "#fecaca" : "#bbf7d0"}`,
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: activeTab === "before" ? "#ef4444" : "#16a34a",
                }}
              >
                {activeTab === "before" ? "15 min" : "5 sec"}
              </span>
              <span style={{ fontSize: 13, color: "#6b7280" }}>
                per bill
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

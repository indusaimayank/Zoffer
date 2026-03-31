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
            transition: "all 0.7s var(--ease-smooth)",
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
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "0.75rem" }}>
            Before vs After Zoffer
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--z-gray-500)", lineHeight: 1.6 }}>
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
            transition: "all 0.7s var(--ease-smooth) 0.2s",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "var(--z-gray-100)",
              borderRadius: 50,
              padding: 4,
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
                  fontSize: "0.9rem",
                  transition: "all 0.3s var(--ease-smooth)",
                  background: activeTab === tab
                    ? tab === "before" ? "#fee2e2" : "var(--z-green-500)"
                    : "transparent",
                  color: activeTab === tab
                    ? tab === "before" ? "#dc2626" : "white"
                    : "var(--z-gray-500)",
                  boxShadow: activeTab === tab ? "var(--shadow-sm)" : "none",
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
            transition: "all 0.7s var(--ease-smooth) 0.3s",
          }}
        >
          <div
            style={{
              borderRadius: 20,
              border: `2px solid ${activeTab === "before" ? "#fecaca" : "var(--z-green-200)"}`,
              overflow: "hidden",
              transition: "border-color 0.3s",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "1rem 1.5rem",
                background: activeTab === "before" ? "#fef2f2" : "var(--z-green-50)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderBottom: `1px solid ${activeTab === "before" ? "#fecaca" : "var(--z-green-200)"}`,
                transition: "all 0.3s",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: activeTab === "before" ? "#ef4444" : "var(--z-green-500)",
                }}
              />
              <span style={{
                fontWeight: 600,
                fontSize: 14,
                color: activeTab === "before" ? "#dc2626" : "var(--z-green-700)",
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
                          ? "1px solid var(--z-gray-100)"
                          : "none",
                      animation: "fadeInUp 0.4s var(--ease-smooth) both",
                      animationDelay: `${i * 80}ms`,
                    }}
                  >
                    <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
                    <span
                      style={{
                        fontSize: "0.95rem",
                        color: "var(--z-gray-700)",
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
                background: activeTab === "before" ? "#fef2f2" : "var(--z-green-50)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                borderTop: `1px solid ${activeTab === "before" ? "#fecaca" : "var(--z-green-200)"}`,
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: activeTab === "before" ? "#ef4444" : "var(--z-green-600)",
                }}
              >
                {activeTab === "before" ? "15 min" : "5 sec"}
              </span>
              <span style={{ fontSize: 13, color: "var(--z-gray-500)" }}>
                per bill
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

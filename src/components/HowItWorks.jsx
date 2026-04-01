import React from "react";
import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    number: "1",
    emoji: "📤",
    title: "Forward your bill",
    desc: "Send any invoice image or PDF to Zoffer on WhatsApp",
    color: "var(--z-green-500)",
    bg: "var(--z-green-50)",
  },
  {
    number: "2",
    emoji: "🤖",
    title: "AI extracts data",
    desc: "Amount, vendor, date, GST — everything extracted automatically",
    color: "var(--z-blue-500)",
    bg: "var(--z-blue-50)",
  },
  {
    number: "3",
    emoji: "✅",
    title: "Books updated",
    desc: "Your accounting books are updated in real-time. You're done!",
    color: "#a855f7",
    bg: "#f5f3ff",
  },
];

export default function HowItWorks() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="section-padding"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "50%",
          background: "radial-gradient(ellipse at center, rgba(24,184,101,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-z">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 600,
            margin: "0 auto 4rem",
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
              background: "rgba(34, 197, 94, 0.1)",
              border: "1px solid rgba(34, 197, 94, 0.2)",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              color: "#4ade80",
              marginBottom: "1rem",
            }}
          >
            🔄 How it Works
          </div>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              marginBottom: "0.75rem",
              color: "#f8fafc",
            }}
          >
            Three steps. That's it.
          </h2>
          <p style={{ fontSize: "1.1rem", color: "#9ca3af", lineHeight: 1.6 }}>
            No onboarding. No training. No setup fees. Just start forwarding.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 0,
            maxWidth: 700,
            margin: "0 auto",
          }}
          className="steps-container"
        >
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "2rem",
                position: "relative",
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                borderRadius: "20px",
                padding: "2rem",
                marginTop: i > 0 ? "1rem" : "0",
                backdropFilter: "blur(12px)",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                transitionDelay: `${i * 150}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.boxShadow = "0 20px 40px -10px rgba(0,0,0,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Timeline */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: step.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "white",
                    boxShadow: `0 0 0 6px ${step.color}20, 0 4px 15px ${step.color}30`,
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  {step.emoji}
                </div>

              </div>

              {/* Content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: step.color,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: 8,
                  }}
                >
                  Step {step.number}
                </div>
                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#f8fafc",
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: "1rem",
                    color: "#9ca3af",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

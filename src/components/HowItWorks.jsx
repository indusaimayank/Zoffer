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
        background: "var(--gradient-dark)",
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
              background: "rgba(24,184,101,0.1)",
              border: "1px solid rgba(24,184,101,0.2)",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              color: "var(--z-green-300)",
              marginBottom: "1rem",
            }}
          >
            🔄 How it Works
          </div>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              marginBottom: "0.75rem",
              color: "white",
            }}
          >
            Three steps. That's it.
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--z-gray-400)", lineHeight: 1.6 }}>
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
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-30px)",
                transition: "all 0.7s var(--ease-smooth)",
                transitionDelay: `${i * 200}ms`,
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
                {i < steps.length - 1 && (
                  <div
                    style={{
                      width: 2,
                      flex: 1,
                      minHeight: 40,
                      background: `linear-gradient(to bottom, ${step.color}40, ${steps[i + 1].color}40)`,
                    }}
                  />
                )}
              </div>

              {/* Content */}
              <div
                style={{
                  paddingBottom: i < steps.length - 1 ? "2.5rem" : 0,
                  paddingTop: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: step.color,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: 4,
                  }}
                >
                  Step {step.number}
                </div>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "white",
                    marginBottom: 6,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--z-gray-400)",
                    lineHeight: 1.6,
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

import React, { useState, useEffect } from "react";
import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    name: "Rajesh Gupta",
    role: "Owner, Gupta Traders",
    location: "Delhi",
    avatar: "RG",
    text: "I used to spend 2 hours every day entering invoices. Now I just forward them. Zoffer saved me 10+ hours every week.",
    rating: 5,
    metric: "10+ hours saved/week",
    color: "#10b981",
  },
  {
    name: "Priya Sharma",
    role: "CA, Sharma & Associates",
    location: "Mumbai",
    avatar: "PS",
    text: "My MSME clients love this. No more chasing them for invoices. They forward everything on WhatsApp and I get clean data.",
    rating: 5,
    metric: "30+ clients onboarded",
    color: "#3b82f6",
  },
  {
    name: "Amit Patel",
    role: "Founder, QuickPrint",
    location: "Ahmedabad",
    avatar: "AP",
    text: "Payment collections improved 40% since using Zoffer. AI reminds clients about pending payments automatically!",
    rating: 5,
    metric: "40% faster payments",
    color: "#a855f7",
  },
];

const stats = [
  { value: "500+", label: "Businesses", icon: "🏢" },
  { value: "50K+", label: "Bills Processed", icon: "📄" },
  { value: "10K+", label: "Hours Saved", icon: "⏰" },
  { value: "99.2%", label: "Accuracy", icon: "🎯" },
];

export default function Testimonials() {
  const [ref, isVisible] = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActiveIndex((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" ref={ref} className="section-padding" style={{ background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)" }}>
      <div className="container-z">
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 3.5rem", opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(30px)", transition: "all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px", background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 50, fontSize: 13, fontWeight: 500, color: "#b45309", marginBottom: "1rem" }}>⭐ Loved by Businesses</div>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "0.75rem", color: "#111827" }}>Don't take our word for it</h2>
          <p style={{ fontSize: "1.1rem", color: "#6b7280", lineHeight: 1.6 }}>See what Indian business owners say about Zoffer.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "1rem", marginBottom: "3rem" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center", padding: "1.25rem 1rem", borderRadius: 16, background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", border: "1px solid rgba(0,0,0,0.05)", transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)", cursor: "default", opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(20px)", transitionDelay: `${i * 100}ms` }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 40px -10px rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, background: "linear-gradient(135deg, #18b865, #2563eb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ padding: "2rem", borderRadius: 20, border: `1px solid ${activeIndex === i ? t.color + "30" : "rgba(0,0,0,0.05)"}`, background: activeIndex === i ? `${t.color}05` : "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)", cursor: "default", opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(30px)", transitionDelay: `${(i + 4) * 100}ms` }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 40px -10px rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ marginBottom: "1rem", fontSize: 16 }}>{"⭐".repeat(t.rating)}</div>
              <p style={{ fontSize: "0.95rem", color: "#4b5563", lineHeight: 1.7, marginBottom: "1.25rem", fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "inline-flex", padding: "4px 12px", background: t.color + "10", borderRadius: 50, fontSize: 12, fontWeight: 600, color: t.color, marginBottom: "1rem" }}>{t.metric}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: `linear-gradient(135deg, ${t.color}20, ${t.color}40)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: t.color }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#111827" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>{t.role} · {t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: "2rem" }}>
          {testimonials.map((t, i) => (
            <button key={i} onClick={() => setActiveIndex(i)} style={{ width: activeIndex === i ? 24 : 8, height: 8, borderRadius: 4, border: "none", background: activeIndex === i ? t.color : "#d1d5db", cursor: "pointer", transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" }} />
          ))}
        </div>
      </div>
    </section>
  );
}

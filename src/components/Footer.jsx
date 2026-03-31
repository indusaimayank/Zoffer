import React from "react";
import logo from "../assets/Zoffer_logo_transparent.png";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Demo", href: "#product-demo" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  Support: [
    { label: "Contact Us", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer id="footer" style={{ background: "var(--z-gray-950)", padding: "4rem 0 2rem" }}>
      <div className="container-z">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1rem" }}>
              <img src={logo} alt="Zoffer" style={{ height: 28, filter: "brightness(0) invert(1)" }} />
              <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "white" }}>Zoffer</span>
            </div>
            <p style={{ fontSize: 13, color: "var(--z-gray-400)", lineHeight: 1.6 }}>
              AI-powered accounting on WhatsApp for Indian small businesses.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: "var(--z-gray-300)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>{title}</h4>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} style={{ fontSize: 14, color: "var(--z-gray-400)", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={(e) => e.target.style.color = "var(--z-green-400)"}
                      onMouseLeave={(e) => e.target.style.color = "var(--z-gray-400)"}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: 13, color: "var(--z-gray-500)" }}>
            © 2026 Zoffer. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            {["Twitter", "LinkedIn", "WhatsApp"].map((s) => (
              <a key={s} href="#" style={{ fontSize: 13, color: "var(--z-gray-500)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => e.target.style.color = "var(--z-green-400)"}
                onMouseLeave={(e) => e.target.style.color = "var(--z-gray-500)"}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

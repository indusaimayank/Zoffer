import React from "react";

export default function BillCard({ card, pos, scale, progress }) {
  const showCapture = progress > 0.45;

  return (
    <div
      style={{
        position: "absolute",
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transform: `translate(-50%, -50%) rotate(${pos.r}deg) scale(${scale})`,
        width: "clamp(125px, 14vw, 150px)",
        padding: "11px 13px",
        borderRadius: 14,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        border: `1.5px solid ${showCapture ? card.color + '30' : 'rgba(0,0,0,0.06)'}`,
        boxShadow: showCapture
          ? `0 4px 20px ${card.color}15`
          : "0 2px 12px rgba(0,0,0,0.06)",
        zIndex: 6,
        willChange: "transform, left, top",
        transition: "border-color 0.4s, box-shadow 0.4s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ fontSize: 16 }}>{card.emoji}</span>
        <span style={{
          fontSize: 10, fontWeight: 600, color: "var(--z-gray-600)",
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>{card.vendor}</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: card.color }}>
        {card.amount}
      </div>
      {showCapture && (
        <div style={{
          marginTop: 3, fontSize: 9, color: "var(--z-green-600, #16a34a)",
          fontWeight: 500, opacity: Math.min(1, (progress - 0.45) * 5),
        }}>✅ Captured</div>
      )}
    </div>
  );
}

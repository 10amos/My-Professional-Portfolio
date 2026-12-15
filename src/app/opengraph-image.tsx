import { ImageResponse } from "next/og";

export const alt = "Amos Sunday — engineering what's next";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ background: "#0f172a", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "white" }}>
      <div style={{ fontSize: 24, color: "#93c5fd", letterSpacing: 4 }}>AMOS SUNDAY / PORTFOLIO</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
        <span>Thoughtful technology.</span><span style={{ color: "#93c5fd" }}>Real-world impact.</span>
      </div>
      <div style={{ fontSize: 24, color: "#cbd5e1" }}>SOFTWARE ENGINEERING · ENTERPRISE IT · SOLUTIONS ARCHITECTURE</div>
    </div>,
    size,
  );
}

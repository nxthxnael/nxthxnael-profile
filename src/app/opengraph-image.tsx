import { ImageResponse } from "next/og";

export const alt =
  "Nathanael Mutua (nxthxnael), developer, designer and entrepreneur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 100%)",
        color: "#ffffff",
      }}
    >
      <div style={{ fontSize: 32, opacity: 0.8 }}>nxthxnael.dev</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 88, fontWeight: 700 }}>Nathanael Mutua</div>
        <div style={{ fontSize: 40, marginTop: 16, opacity: 0.9 }}>
          Developer, designer and entrepreneur in Kenya
        </div>
      </div>
    </div>,
    size,
  );
}

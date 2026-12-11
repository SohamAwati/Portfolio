import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#080A0F",
          color: "#F2F5FA",
          backgroundImage:
            "radial-gradient(circle at 80% 35%, rgba(108,140,255,0.22), transparent 45%), radial-gradient(circle at 20% 80%, rgba(67,217,208,0.12), transparent 40%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.18em",
            color: "#929BAD",
          }}
        >
          <span>SOHAM AWATI</span>
          <span style={{ color: "#43D9D0" }}>ENGINEERING × SYSTEMS × OPERATIONS</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "820px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            THE DIGITAL UNIVERSE
          </div>
          <div style={{ fontSize: 28, color: "#929BAD", lineHeight: 1.4 }}>
            Building systems. Understanding people. Turning complexity into clarity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#929BAD",
          }}
        >
          <span>Pune, India · Information Technology · PCCOE</span>
          <span style={{ color: "#6C8CFF" }}>sohamawati.dev</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

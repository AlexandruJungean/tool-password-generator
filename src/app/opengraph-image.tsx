import { ImageResponse } from "next/og";
import { SITE_TITLE } from "@/lib/env";

export const dynamic = "force-static";
export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#222222",
          backgroundImage:
            "radial-gradient(1200px 500px at 50% -10%, rgba(103,139,158,0.16), transparent 55%)",
          color: "#f1f4f4",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: "0.04em" }}>Alex Jungean</div>
        <div
          style={{
            marginTop: 48,
            fontSize: 72,
            fontWeight: 600,
            letterSpacing: "-0.03em",
          }}
        >
          Password Generator
        </div>
        <div style={{ marginTop: 16, fontSize: 28, fontWeight: 600, color: "#8aacbb" }}>
          Jungean Tools
        </div>
        <div style={{ marginTop: 72, fontSize: 16, color: "#bfbfbf" }}>contact me:</div>
        <div style={{ marginTop: 8, fontSize: 22, fontWeight: 600 }}>alex.jungean@gmail.com</div>
        <div
          style={{
            position: "absolute",
            right: 48,
            bottom: 36,
            fontSize: 18,
          }}
        >
          alexjungean.com
        </div>
      </div>
    ),
    { ...size },
  );
}

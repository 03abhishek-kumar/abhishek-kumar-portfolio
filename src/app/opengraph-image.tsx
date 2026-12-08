import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: Software Engineer & Product Builder`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#070707",
          color: "#f2f2f2",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 2, color: "#e3121f", textTransform: "uppercase" }}>
          Software engineer / Full-stack / AI products
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 190, fontWeight: 600, letterSpacing: -12, lineHeight: 0.85 }}>
          <div>Abhishek</div>
          <div style={{ display: "flex" }}>
            Kumar<span style={{ color: "#e3121f" }}>.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}

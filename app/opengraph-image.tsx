import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview shown by LinkedIn, Discord, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0f4c81", color: "#f8f4ea" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, letterSpacing: -5 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#f8f4ea" }}>{profile.title}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 32, color: "#e3a93c" }}>
        <div style={{ width: 18, height: 18, background: "#e3a93c", marginRight: 20 }} />
        {profile.availability}
      </div>
    </div>,
    size,
  );
}

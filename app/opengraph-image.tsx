import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview shown by LinkedIn, Discord, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0a0a0b", color: "#ededed" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, letterSpacing: -5 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#b9bcc2" }}>{profile.title}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 32, color: "#4ade80" }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: "#4ade80", marginRight: 20 }} />
        {profile.availability}
      </div>
    </div>,
    size,
  );
}

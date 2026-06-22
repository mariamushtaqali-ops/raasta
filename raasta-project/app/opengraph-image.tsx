import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "raasta - Navigate Pakistan's legal and property processes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() { return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 80px", color: "#0A1020", background: "linear-gradient(135deg,#F3F7FF,#FFFFFF 65%)", fontFamily: "sans-serif" }}><div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 800 }}><span style={{ display: "flex", width: 52, height: 52, alignItems: "center", justifyContent: "center", borderRadius: 14, color: "white", background: "#1746D1" }}>r</span>raasta<span style={{ color: "#1746D1" }}>.</span></div><div style={{ display: "flex", flexDirection: "column" }}><div style={{ maxWidth: 950, fontSize: 65, lineHeight: 1.08, letterSpacing: -2.8, fontWeight: 800 }}>A clearer path through Pakistan&apos;s property and legal processes.</div><div style={{ marginTop: 26, fontSize: 27, color: "#5D6678" }}>Built for overseas Pakistanis.</div></div><div style={{ display: "flex", color: "#1746D1", fontSize: 21, fontWeight: 700 }}>JOIN THE EARLY ACCESS WAITLIST →</div></div>, size); }

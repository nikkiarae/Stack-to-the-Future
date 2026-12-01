import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: "76px 86px", background: "#17162d", color: "#f5f3ff", flexDirection: "column", justifyContent: "center", borderLeft: "22px solid #ffae77" }}>
        <div style={{ display: "flex", color: "#c1b7ff", fontSize: 26, letterSpacing: 4, marginBottom: 30 }}>
          THE SOFTWARE ENGINEERING FIELD GUIDE
        </div>
        <div style={{ display: "flex", fontSize: 94, lineHeight: 1, fontWeight: 700 }}>
          Stack to the
        </div>
        <div style={{ display: "flex", color: "#ffae77", fontSize: 108, lineHeight: 1, fontWeight: 700 }}>
          Future.
        </div>
        <div style={{ display: "flex", color: "#dedaf5", fontSize: 30, marginTop: 40 }}>
          Checklists, explanations, and tools for the work ahead.
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

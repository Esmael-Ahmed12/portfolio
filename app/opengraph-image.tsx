import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Esmael Ahmed Abdu — Full-Stack Software Engineer, AI/ML Researcher & Head of App Factory Academy";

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
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "linear-gradient(to right, rgba(226, 232, 240, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.55) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          color: "#0F172A",
        }}
      >
        {/* Top Architectural Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            backgroundColor: "#0F172A",
          }}
        />

        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              EA
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "19px",
                fontWeight: 600,
                color: "#475569",
                letterSpacing: "-0.01em",
              }}
            >
              esmaelahmed.appfactoryacademy.edu.et
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid #E2E8F0",
              backgroundColor: "#F8FAFC",
              fontSize: "16px",
              fontWeight: 500,
              color: "#334155",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "999px",
                backgroundColor: "#059669",
              }}
            />
            <span>4/4 Production Systems Live</span>
          </div>
        </div>

        {/* Main Identity Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            padding: "28px 0",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#64748B",
              marginBottom: "16px",
            }}
          >
            Wollo University (KIoT) · Kombolcha, Ethiopia
          </div>

          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#0F172A",
            }}
          >
            Esmael Ahmed Abdu
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: 500,
              color: "#475569",
              marginTop: "20px",
              lineHeight: 1.4,
            }}
          >
            Full-Stack Software Engineer · AI/ML Researcher · Head of App Factory Academy
          </div>
        </div>

        {/* Footer Metrics Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #CBD5E1",
            paddingTop: "28px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 700, color: "#0F172A" }}>
                52+
              </span>
              <span style={{ fontSize: "15px", color: "#64748B", marginTop: "2px" }}>
                Active Trainees
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 700, color: "#0F172A" }}>
                526+
              </span>
              <span style={{ fontSize: "15px", color: "#64748B", marginTop: "2px" }}>
                Scholar Citations
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 700, color: "#0F172A" }}>
                71+
              </span>
              <span style={{ fontSize: "15px", color: "#64748B", marginTop: "2px" }}>
                Verified Reviews
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 700, color: "#0F172A" }}>
                ACL 2027
              </span>
              <span style={{ fontSize: "15px", color: "#64748B", marginTop: "2px" }}>
                Sing Me Amharic LLM
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "16px",
              fontWeight: 600,
              color: "#0F172A",
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #E2E8F0",
              backgroundColor: "#F8FAFC",
            }}
          >
            esmael.ahmed@wu.edu.et
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

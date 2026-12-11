import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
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
          justifyContent: "space-between",
          background: "#F0EEE6",
          color: "#141413",
          padding: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #CCCBC8",
            paddingBottom: 20,
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.wordmark}
          </span>
          <span style={{ fontSize: 18, color: "#5C5B56" }}>
            Austin, TX &middot; New York, NY
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            background: "#F5E3C7",
            borderRadius: 24,
            padding: 48,
          }}
        >
          <span style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 700 }}>
            Turn ChatGPT answers into pipeline.
          </span>
          <span style={{ fontSize: 26, lineHeight: 1.4, color: "#141413" }}>
            US ChatGPT Ads Management, Context Hint Targeting, Shopping Feeds &amp; CAPI Attribution.
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 8 }}>
            <span
              style={{
                background: "#D97757",
                color: "#141413",
                padding: "12px 28px",
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              {siteConfig.domain}
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
